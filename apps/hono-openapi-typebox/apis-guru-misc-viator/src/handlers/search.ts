import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SearchFreetextResponseSchema,
  BasicErrorModelSchema,
  BookingEngineIdSchema,
  MerchantNetPriceFromSchema,
  MerchantNetPriceFromFormattedSchema,
  OnRequestPeriodSchema,
  OnSaleSchema,
  PriceSchema,
  PriceFormattedSchema,
  RatingSchema,
  ReviewCountSchema,
  RrpSchema,
  RrpFormattedSchema,
  SavingAmountSchema,
  SavingAmountFormatedSchema,
  SortOrderSchema,
  TopXSchema,
  TranslationLevelSchema,
  WebURLSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const searchHandler = new Hono()
  .post(
    '/search/freetext',
    describeRoute({
      description:
        'Free text search\n- This service provides a **free text search across all products and destinations**\n- The `text` parameter is required\n- **Note:** results include a type indicator (`type`) that you can use to display each result appropriately based on its content\n',
      operationId: 'searchFreetext',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '1': { $ref: '#/components/examples/search-freetext-example-1' },
                '2': { $ref: '#/components/examples/search-freetext-example-2' },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(SearchFreetextResponseSchema, {
                          description: '**array** of search results',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/search/freetext',
      tags: ['Product services'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          currencyCode: Type.Optional(
            Type.String({
              description:
                '**currency code** for the currency in which to display product pricing information',
            }),
          ),
          destId: Type.Optional(
            Type.Integer({
              description:
                '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
            }),
          ),
          searchTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('PRODUCT'),
                Type.Literal('DESTINATION'),
                Type.Literal('ATTRACTION'),
                Type.Literal('RECOMMENDATION'),
              ]),
              {
                description:
                  '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
              },
            ),
          ),
          sortOrder: Type.Optional(SortOrderSchema),
          text: Type.Optional(Type.String({ description: '**text** to search for' })),
          topX: Type.Optional(TopXSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products',
    describeRoute({
      description:
        'Search for products\nThis service is used to search for products based on various criteria; such as:\n* the destination (locale) in which it operates\n* its association with a tourist attraction\n* its category and/or subcategory\n* the time period during which it operates\nThe fields you include in the request body for this service determine the kind of search that will be performed.\n\n**&lt;u&gt;Note&lt;/u&gt;**: \n\n* You can search **EITHER** by destination (`destId`) **OR** by attraction-link (`seoId`), but not both.\n* The destination identifier (`destId`) can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service.\n* The category (`catId`) and subcategory (`subCatId`) identifiers can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service.\n* The attraction identifier (`seoId`) can be retrieved from the [/taxonomy/attractions](#operation/taxonomyAttractions) service.\n\n**&lt;u&gt;Examples&lt;/u&gt;**:\n\n**Search by destination**:\n\n* E.g., "Top ten highest-rated yoga classes operating in Las Vegas:\n```javascript\n{\n    "destId": 684,\n    "subCatId": 26052,\n    "sortOrder": "REVIEW_AVG_RATING_D",\n    "topX": "1-3"\n}\n```\n\n**Search by attraction-link**:\n\n* E.g., "Products related to Everglades National Park operating 21-26 May 2019 in order of descending price":\n```javascript\n{\n    "seoId": 1115,\n    "sortOrder": "PRICE_FROM_D",\n    "topX": "1-3"\n}\n```\n\n**&lt;u&gt;\'Freesale-only\' merchants&lt;/u&gt;**:\n- Merchants with a "freesale only" key *must* pass `startDate` and `endDate` to this service to retrieve a list of all available \'freesale\' products (and \'freesale/on-request\' products that are currently \'freesale\') in the destination. \n- E.g., the following request body will result in \'freesale/on-request\' products within their on-request period not appearing in the results from this service. \n```javascript\n{\n    "destId": 684,\n    "startDate": "2020-02-21",\n    "endDate": "2020-03-21",\n    "sortOrder": "PRICE_FROM_D",\n    "topX": "1-3"\n}\n```\n\n- If `startDate` and `endDate` are omitted, \'freesale/on-request\' products that are presently within their on-request period may appear to be available to customers, but won\'t be available at the time of booking.\n',
      operationId: 'searchProducts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '1': { $ref: '#/components/examples/search-products-example-1' },
                '2': { $ref: '#/components/examples/search-products-example-2' },
                '3': { $ref: '#/components/examples/search-products-example-3' },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(
                          Type.Object({
                            admission: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            available: Type.Optional(
                              Type.Boolean({ description: 'ignore (Viator only)' }),
                            ),
                            bookingEngineId: Type.Optional(BookingEngineIdSchema),
                            catIds: Type.Optional(
                              Type.Array(Type.Integer(), {
                                description:
                                  '**list** of unique numeric category identifiers for *this* product\n- the `categoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                              }),
                            ),
                            code: Type.Optional(
                              Type.String({
                                description: '**unique alphanumeric identifier** of *this* product',
                              }),
                            ),
                            currencyCode: Type.Optional(
                              Type.String({
                                description:
                                  "**indicator** of the currency in which *this* product's prices are displayed",
                                examples: ['EUR'],
                              }),
                            ),
                            duration: Type.Optional(
                              Type.String({
                                description:
                                  '**natural-language description** of the duration of *this* product',
                              }),
                            ),
                            essential: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            merchantCancellable: Type.Optional(
                              Type.Boolean({
                                description:
                                  'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                              }),
                            ),
                            merchantNetPriceFrom: Type.Optional(MerchantNetPriceFromSchema),
                            merchantNetPriceFromFormatted: Type.Optional(
                              MerchantNetPriceFromFormattedSchema,
                            ),
                            onRequestPeriod: Type.Optional(OnRequestPeriodSchema),
                            onSale: Type.Optional(OnSaleSchema),
                            panoramaCount: Type.Optional(
                              Type.Integer({
                                description:
                                  '**number** of panoramic images available for *this* product',
                              }),
                            ),
                            pas: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            photoCount: Type.Optional(
                              Type.Integer({
                                description:
                                  '**number** of user photos published for *this* product',
                              }),
                            ),
                            price: Type.Optional(PriceSchema),
                            priceFormatted: Type.Optional(PriceFormattedSchema),
                            primaryDestinationId: Type.Optional(
                              Type.Integer({
                                description:
                                  "**unique numeric identifier** of *this* product's primary destination",
                              }),
                            ),
                            primaryDestinationName: Type.Optional(
                              Type.String({
                                description:
                                  "**natural-language name** of *this* product's primary destination",
                              }),
                            ),
                            primaryDestinationUrlName: Type.Optional(
                              Type.String({
                                description:
                                  "**URL-formatted name** of *this* product's primary destination",
                              }),
                            ),
                            primaryGroupId: Type.Optional(
                              Type.Integer({ description: 'ignore (Viator only)' }),
                            ),
                            productUrlName: Type.Optional(
                              Type.String({
                                description: '**URL-formatted name** of *this* product',
                              }),
                            ),
                            rating: Type.Optional(RatingSchema),
                            reviewCount: Type.Optional(ReviewCountSchema),
                            rrp: Type.Optional(RrpSchema),
                            rrpformatted: Type.Optional(RrpFormattedSchema),
                            savingAmount: Type.Optional(SavingAmountSchema),
                            savingAmountFormated: Type.Optional(SavingAmountFormatedSchema),
                            shortDescription: Type.Optional(
                              Type.String({
                                description:
                                  '**HTML-formatted natural-language description** of *this* product',
                              }),
                            ),
                            shortTitle: Type.Optional(
                              Type.String({
                                description:
                                  '**short natural-language title** of *this* product (for use when there is a need to conserve space)',
                              }),
                            ),
                            sortOrder: Type.Optional(
                              Type.Integer({ description: '**sort order** for *this* product' }),
                            ),
                            specialOfferAvailable: Type.Optional(
                              Type.Boolean({ description: 'ignore (Viator only)' }),
                            ),
                            specialReservation: Type.Optional(
                              Type.Boolean({ description: 'ignore (Viator only)' }),
                            ),
                            specialReservationDetails: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            sslSupported: Type.Optional(
                              Type.Any({ description: 'ignore (Viator only)' }),
                            ),
                            subCatIds: Type.Optional(
                              Type.Array(Type.Integer(), {
                                description:
                                  '**list** of unique numeric subcategory identifiers for *this* product\n- the `subcategoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                              }),
                            ),
                            supplierCode: Type.Optional(
                              Type.String({
                                description:
                                  "**unique identifier** of *this* product's supplier in text string format",
                              }),
                            ),
                            supplierName: Type.Optional(
                              Type.String({
                                description:
                                  "**natural-language name** of *this* product's supplier",
                                examples: ['V Theater Group, LLC'],
                              }),
                            ),
                            thumbnailHiResURL: Type.Optional(
                              Type.String({
                                description:
                                  '**URL** for the high resolution thumbnail for *this* product',
                              }),
                            ),
                            thumbnailURL: Type.Optional(
                              Type.String({
                                description: "**URL** for *this* product's thumbnail image",
                              }),
                            ),
                            title: Type.Optional(
                              Type.String({
                                description: '**natural-language title** of *this* product',
                              }),
                            ),
                            translationLevel: Type.Optional(TranslationLevelSchema),
                            uniqueShortDescription: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            videoCount: Type.Optional(
                              Type.Integer({
                                description:
                                  'ignore (Viator only) – videos are not available to partners',
                              }),
                            ),
                            webURL: Type.Optional(WebURLSchema),
                          }),
                          { description: '**array** of product objects' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/search/products',
      tags: ['Product services'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          catId: Type.Optional(
            Type.Integer({
              description:
                '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
            }),
          ),
          currencyCode: Type.Optional(
            Type.String({ description: '**currency** in which to display product prices' }),
          ),
          destId: Type.Optional(
            Type.Integer({
              description:
                '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            }),
          ),
          endDate: Type.Optional(
            Type.String({
              description:
                "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
            }),
          ),
          seoId: Type.Optional(
            Type.String({
              description:
                '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            }),
          ),
          sortOrder: Type.Optional(
            Type.Union(
              [
                Type.Literal('TOP_SELLERS'),
                Type.Literal('REVIEW_AVG_RATING_A'),
                Type.Literal('REVIEW_AVG_RATING_D'),
                Type.Literal('PRICE_FROM_A'),
                Type.Literal('PRICE_FROM_D'),
              ],
              {
                description:
                  '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
              },
            ),
          ),
          startDate: Type.Optional(
            Type.String({
              description:
                "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
            }),
          ),
          subCatId: Type.Optional(
            Type.Integer({
              description:
                '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
            }),
          ),
          topX: Type.Optional(TopXSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products/codes',
    describeRoute({
      description:
        "Search by product code\n- This service returns an array of products given an array of product identifiers that is useful for wishlist / shopping cart / user account display \n- **Note**: requesting an inactive or non-existent product code will return `0`, `null` and blank values (as per the 'invalid_product' example).\n",
      operationId: 'searchProductsCodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '1': { $ref: '#/components/examples/search-products-codes-example-1' },
                '2': { $ref: '#/components/examples/search-products-codes-example-2' },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(
                          Type.Object({
                            admission: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            bookingEngineId: Type.Optional(BookingEngineIdSchema),
                            catIds: Type.Optional(
                              Type.Array(Type.Integer(), {
                                description:
                                  '**list** of category identifiers *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                              }),
                            ),
                            code: Type.Optional(
                              Type.String({
                                description: '**unique alphanumeric identifier** of *this* product',
                              }),
                            ),
                            currencyCode: Type.Optional(
                              Type.String({
                                description:
                                  "**currency** in which *this* product's pricing is displayed",
                              }),
                            ),
                            duration: Type.Optional(
                              Type.String({
                                description:
                                  "**natural-language description** of *this* product's duration",
                              }),
                            ),
                            essential: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            merchantCancellable: Type.Optional(
                              Type.Boolean({
                                description:
                                  'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                              }),
                            ),
                            merchantNetPriceFrom: Type.Optional(MerchantNetPriceFromSchema),
                            merchantNetPriceFromFormatted: Type.Optional(
                              MerchantNetPriceFromFormattedSchema,
                            ),
                            onRequestPeriod: Type.Optional(OnRequestPeriodSchema),
                            onSale: Type.Optional(OnSaleSchema),
                            panoramaCount: Type.Optional(
                              Type.Integer({
                                description:
                                  '**number** of panoramic images available for *this* product',
                              }),
                            ),
                            pas: Type.Optional(
                              Type.Union([
                                Type.Object({}, { description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            photoCount: Type.Optional(
                              Type.Integer({
                                description:
                                  '**number** of user photos published for *this* product',
                              }),
                            ),
                            price: Type.Optional(PriceSchema),
                            priceFormatted: Type.Optional(
                              Type.String({
                                description:
                                  "**currency-formatted suggested sell 'from' price** of *this* product",
                              }),
                            ),
                            primaryDestinationId: Type.Optional(
                              Type.Integer({
                                description:
                                  "**unique numeric identifier** of *this* product's primary destination",
                              }),
                            ),
                            primaryDestinationName: Type.Optional(
                              Type.String({
                                description:
                                  "**natural-language name** of *this* product's primary destination",
                              }),
                            ),
                            primaryGroupId: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            rating: Type.Optional(RatingSchema),
                            reviewCount: Type.Optional(ReviewCountSchema),
                            rrp: Type.Optional(RrpSchema),
                            rrpformatted: Type.Optional(RrpFormattedSchema),
                            savingAmount: Type.Optional(SavingAmountSchema),
                            savingAmountFormated: Type.Optional(SavingAmountFormatedSchema),
                            shortDescription: Type.Optional(
                              Type.String({
                                description:
                                  '**natural-language description** of *this* product (short)',
                                examples: [
                                  "Enjoy a fun filled day out, the whole family can enjoy Manly SEA LIFE Sanctuary! You'll see a vast array of marine life and meet some of Australia's most deadly animals. Learn all about these animals during the daily live shows and guided tours. The expert staff will share stories, interesting facts and answer all of your questions about these often misunderstood creatures.",
                                ],
                              }),
                            ),
                            shortTitle: Type.Optional(
                              Type.String({
                                description:
                                  '**natural-language title** (shortened) of *this* product',
                              }),
                            ),
                            sortOrder: Type.Optional(
                              Type.Integer({
                                description: '**sort order** for *this* search result',
                              }),
                            ),
                            specialOfferAvailable: Type.Optional(
                              Type.Boolean({
                                description:
                                  "**indicator**: `true` if a special offer is available for *this* product. If `true`, this means that the `specialOffer` field in the response from the [/product] service will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'",
                              }),
                            ),
                            specialReservation: Type.Optional(
                              Type.Boolean({ description: 'ignore (Viator only)' }),
                            ),
                            specialReservationDetails: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            subCatIds: Type.Optional(
                              Type.Array(Type.Integer(), {
                                description:
                                  '**list** of subcategory identifiers that *this* product falls under \n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                              }),
                            ),
                            supplierCode: Type.Optional(
                              Type.String({
                                description: "**unique identifier** of *this* product's supplier",
                              }),
                            ),
                            supplierName: Type.Optional(
                              Type.String({
                                description:
                                  "**natural-language name** of *this* product's supplier",
                              }),
                            ),
                            thumbnailHiResURL: Type.Optional(
                              Type.String({
                                description:
                                  "**URL** for *this* product's high-resolution thumbnail image",
                              }),
                            ),
                            thumbnailURL: Type.Optional(
                              Type.String({
                                description: "**URL** for *this* product's thumbnail image",
                              }),
                            ),
                            title: Type.Optional(
                              Type.String({
                                description: '**natural-language title** of *this* product',
                              }),
                            ),
                            translationLevel: Type.Optional(TranslationLevelSchema),
                            uniqueShortDescription: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            videoCount: Type.Optional(
                              Type.Integer({
                                description:
                                  'ignore (Viator only) – videos are not available to partners',
                              }),
                            ),
                            webURL: Type.Optional(WebURLSchema),
                          }),
                          { description: '**array** of product objects' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/search/products/codes',
      tags: ['Product services'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          currencyCode: Type.Optional(
            Type.String({
              description: '**currency code** for the currency in which to display product pricing',
            }),
          ),
          productCodes: Type.Optional(
            Type.Array(Type.String(), { description: '**array** of product codes to search for' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
