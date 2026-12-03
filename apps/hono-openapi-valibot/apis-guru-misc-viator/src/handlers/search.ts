import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  BasicErrorModelSchema,
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(SearchFreetextResponseSchema),
                        v.description('**array** of search results'),
                      ),
                    }),
                  ),
                ]),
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
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** for the currency in which to display product pricing information',
            ),
          ),
          destId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
            ),
          ),
          searchTypes: v.pipe(
            v.array(v.picklist(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION'])),
            v.description(
              '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
            ),
          ),
          sortOrder: SortOrderSchema,
          text: v.pipe(v.string(), v.description('**text** to search for')),
          topX: TopXSchema,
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
                v.intersect([
                  BasicErrorModelSchema,
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              admission: v.pipe(
                                v.nullable(v.string()),
                                v.description('ignore (Viator only)'),
                              ),
                              available: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                              bookingEngineId: BookingEngineIdSchema,
                              catIds: v.pipe(
                                v.array(v.pipe(v.number(), v.integer())),
                                v.description(
                                  '**list** of unique numeric category identifiers for *this* product\n- the `categoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                                ),
                              ),
                              code: v.pipe(
                                v.string(),
                                v.description(
                                  '**unique alphanumeric identifier** of *this* product',
                                ),
                              ),
                              currencyCode: v.pipe(
                                v.string(),
                                v.description(
                                  "**indicator** of the currency in which *this* product's prices are displayed",
                                ),
                                v.metadata({ examples: ['EUR'] }),
                              ),
                              duration: v.pipe(
                                v.string(),
                                v.description(
                                  '**natural-language description** of the duration of *this* product',
                                ),
                              ),
                              essential: v.pipe(
                                v.nullable(v.string()),
                                v.description('ignore (Viator only)'),
                              ),
                              merchantCancellable: v.pipe(
                                v.boolean(),
                                v.description(
                                  'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                ),
                              ),
                              merchantNetPriceFrom: MerchantNetPriceFromSchema,
                              merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema,
                              onRequestPeriod: OnRequestPeriodSchema,
                              onSale: OnSaleSchema,
                              panoramaCount: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**number** of panoramic images available for *this* product',
                                ),
                              ),
                              pas: v.pipe(
                                v.nullable(v.object({})),
                                v.description(
                                  '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
                                ),
                              ),
                              photoCount: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**number** of user photos published for *this* product',
                                ),
                              ),
                              price: PriceSchema,
                              priceFormatted: PriceFormattedSchema,
                              primaryDestinationId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  "**unique numeric identifier** of *this* product's primary destination",
                                ),
                              ),
                              primaryDestinationName: v.pipe(
                                v.string(),
                                v.description(
                                  "**natural-language name** of *this* product's primary destination",
                                ),
                              ),
                              primaryDestinationUrlName: v.pipe(
                                v.string(),
                                v.description(
                                  "**URL-formatted name** of *this* product's primary destination",
                                ),
                              ),
                              primaryGroupId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('ignore (Viator only)'),
                              ),
                              productUrlName: v.pipe(
                                v.string(),
                                v.description('**URL-formatted name** of *this* product'),
                              ),
                              rating: RatingSchema,
                              reviewCount: ReviewCountSchema,
                              rrp: RrpSchema,
                              rrpformatted: RrpFormattedSchema,
                              savingAmount: SavingAmountSchema,
                              savingAmountFormated: SavingAmountFormatedSchema,
                              shortDescription: v.pipe(
                                v.string(),
                                v.description(
                                  '**HTML-formatted natural-language description** of *this* product',
                                ),
                              ),
                              shortTitle: v.pipe(
                                v.string(),
                                v.description(
                                  '**short natural-language title** of *this* product (for use when there is a need to conserve space)',
                                ),
                              ),
                              sortOrder: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('**sort order** for *this* product'),
                              ),
                              specialOfferAvailable: v.pipe(
                                v.boolean(),
                                v.description('ignore (Viator only)'),
                              ),
                              specialReservation: v.pipe(
                                v.boolean(),
                                v.description('ignore (Viator only)'),
                              ),
                              specialReservationDetails: v.pipe(
                                v.nullable(v.string()),
                                v.description('ignore (Viator only)'),
                              ),
                              sslSupported: v.pipe(v.any(), v.description('ignore (Viator only)')),
                              subCatIds: v.pipe(
                                v.array(v.pipe(v.number(), v.integer())),
                                v.description(
                                  '**list** of unique numeric subcategory identifiers for *this* product\n- the `subcategoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                                ),
                              ),
                              supplierCode: v.pipe(
                                v.string(),
                                v.description(
                                  "**unique identifier** of *this* product's supplier in text string format",
                                ),
                              ),
                              supplierName: v.pipe(
                                v.string(),
                                v.description(
                                  "**natural-language name** of *this* product's supplier",
                                ),
                                v.metadata({ examples: ['V Theater Group, LLC'] }),
                              ),
                              thumbnailHiResURL: v.pipe(
                                v.string(),
                                v.description(
                                  '**URL** for the high resolution thumbnail for *this* product',
                                ),
                              ),
                              thumbnailURL: v.pipe(
                                v.string(),
                                v.description("**URL** for *this* product's thumbnail image"),
                              ),
                              title: v.pipe(
                                v.string(),
                                v.description('**natural-language title** of *this* product'),
                              ),
                              translationLevel: TranslationLevelSchema,
                              uniqueShortDescription: v.pipe(
                                v.nullable(v.string()),
                                v.description('ignore (Viator only)'),
                              ),
                              videoCount: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'ignore (Viator only) – videos are not available to partners',
                                ),
                              ),
                              webURL: WebURLSchema,
                            }),
                          ),
                        ),
                        v.description('**array** of product objects'),
                      ),
                    }),
                  ),
                ]),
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
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          catId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description('**currency** in which to display product prices'),
          ),
          destId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.description(
              "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
            ),
          ),
          seoId: v.pipe(
            v.string(),
            v.description(
              '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            ),
          ),
          sortOrder: v.pipe(
            v.picklist([
              'TOP_SELLERS',
              'REVIEW_AVG_RATING_A',
              'REVIEW_AVG_RATING_D',
              'PRICE_FROM_A',
              'PRICE_FROM_D',
            ]),
            v.description(
              '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
            ),
          ),
          startDate: v.pipe(
            v.string(),
            v.description(
              "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
            ),
          ),
          subCatId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
            ),
          ),
          topX: TopXSchema,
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
                v.intersect([
                  BasicErrorModelSchema,
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              admission: v.pipe(
                                v.nullable(v.string()),
                                v.description('ignore (Viator only)'),
                              ),
                              bookingEngineId: BookingEngineIdSchema,
                              catIds: v.pipe(
                                v.array(v.pipe(v.number(), v.integer())),
                                v.description(
                                  '**list** of category identifiers *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                                ),
                              ),
                              code: v.pipe(
                                v.string(),
                                v.description(
                                  '**unique alphanumeric identifier** of *this* product',
                                ),
                              ),
                              currencyCode: v.pipe(
                                v.string(),
                                v.description(
                                  "**currency** in which *this* product's pricing is displayed",
                                ),
                              ),
                              duration: v.pipe(
                                v.string(),
                                v.description(
                                  "**natural-language description** of *this* product's duration",
                                ),
                              ),
                              essential: v.pipe(
                                v.nullable(v.string()),
                                v.description('ignore (Viator only)'),
                              ),
                              merchantCancellable: v.pipe(
                                v.boolean(),
                                v.description(
                                  'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                ),
                              ),
                              merchantNetPriceFrom: MerchantNetPriceFromSchema,
                              merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema,
                              onRequestPeriod: OnRequestPeriodSchema,
                              onSale: OnSaleSchema,
                              panoramaCount: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**number** of panoramic images available for *this* product',
                                ),
                              ),
                              pas: v.pipe(
                                v.nullable(v.object({})),
                                v.description('ignore (Viator only)'),
                              ),
                              photoCount: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**number** of user photos published for *this* product',
                                ),
                              ),
                              price: PriceSchema,
                              priceFormatted: v.pipe(
                                v.string(),
                                v.description(
                                  "**currency-formatted suggested sell 'from' price** of *this* product",
                                ),
                              ),
                              primaryDestinationId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  "**unique numeric identifier** of *this* product's primary destination",
                                ),
                              ),
                              primaryDestinationName: v.pipe(
                                v.string(),
                                v.description(
                                  "**natural-language name** of *this* product's primary destination",
                                ),
                              ),
                              primaryGroupId: v.pipe(
                                v.nullable(v.string()),
                                v.description('ignore (Viator only)'),
                              ),
                              rating: RatingSchema,
                              reviewCount: ReviewCountSchema,
                              rrp: RrpSchema,
                              rrpformatted: RrpFormattedSchema,
                              savingAmount: SavingAmountSchema,
                              savingAmountFormated: SavingAmountFormatedSchema,
                              shortDescription: v.pipe(
                                v.string(),
                                v.description(
                                  '**natural-language description** of *this* product (short)',
                                ),
                                v.metadata({
                                  examples: [
                                    "Enjoy a fun filled day out, the whole family can enjoy Manly SEA LIFE Sanctuary! You'll see a vast array of marine life and meet some of Australia's most deadly animals. Learn all about these animals during the daily live shows and guided tours. The expert staff will share stories, interesting facts and answer all of your questions about these often misunderstood creatures.",
                                  ],
                                }),
                              ),
                              shortTitle: v.pipe(
                                v.string(),
                                v.description(
                                  '**natural-language title** (shortened) of *this* product',
                                ),
                              ),
                              sortOrder: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('**sort order** for *this* search result'),
                              ),
                              specialOfferAvailable: v.pipe(
                                v.boolean(),
                                v.description(
                                  "**indicator**: `true` if a special offer is available for *this* product. If `true`, this means that the `specialOffer` field in the response from the [/product] service will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'",
                                ),
                              ),
                              specialReservation: v.pipe(
                                v.boolean(),
                                v.description('ignore (Viator only)'),
                              ),
                              specialReservationDetails: v.pipe(
                                v.nullable(v.string()),
                                v.description('ignore (Viator only)'),
                              ),
                              subCatIds: v.pipe(
                                v.array(v.pipe(v.number(), v.integer())),
                                v.description(
                                  '**list** of subcategory identifiers that *this* product falls under \n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                                ),
                              ),
                              supplierCode: v.pipe(
                                v.string(),
                                v.description("**unique identifier** of *this* product's supplier"),
                              ),
                              supplierName: v.pipe(
                                v.string(),
                                v.description(
                                  "**natural-language name** of *this* product's supplier",
                                ),
                              ),
                              thumbnailHiResURL: v.pipe(
                                v.string(),
                                v.description(
                                  "**URL** for *this* product's high-resolution thumbnail image",
                                ),
                              ),
                              thumbnailURL: v.pipe(
                                v.string(),
                                v.description("**URL** for *this* product's thumbnail image"),
                              ),
                              title: v.pipe(
                                v.string(),
                                v.description('**natural-language title** of *this* product'),
                              ),
                              translationLevel: TranslationLevelSchema,
                              uniqueShortDescription: v.pipe(
                                v.nullable(v.string()),
                                v.description('ignore (Viator only)'),
                              ),
                              videoCount: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'ignore (Viator only) – videos are not available to partners',
                                ),
                              ),
                              webURL: WebURLSchema,
                            }),
                          ),
                        ),
                        v.description('**array** of product objects'),
                      ),
                    }),
                  ),
                ]),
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
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description('**currency code** for the currency in which to display product pricing'),
          ),
          productCodes: v.pipe(
            v.array(v.string()),
            v.description('**array** of product codes to search for'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
