import { t, type UnwrapSchema } from 'elysia'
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
} from '../../components/schemas'

export const SearchModel = {
  searchFreetextHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  searchFreetextBody: t.Object({
    currencyCode: t.Optional(
      t.String({
        description:
          '**currency code** for the currency in which to display product pricing information',
      }),
    ),
    destId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
      }),
    ),
    searchTypes: t.Optional(
      t.Array(
        t.UnionEnum(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION'], {
          default: undefined,
        }),
        {
          description:
            '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
        },
      ),
    ),
    sortOrder: t.Optional(SortOrderSchema),
    text: t.Optional(t.String({ description: '**text** to search for' })),
    topX: t.Optional(TopXSchema),
  }),
  searchFreetextResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(SearchFreetextResponseSchema, { description: '**array** of search results' }),
      ),
    }),
  ]),
  searchProductsHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  searchProductsBody: t.Object({
    catId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
      }),
    ),
    currencyCode: t.Optional(
      t.String({ description: '**currency** in which to display product prices' }),
    ),
    destId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
      }),
    ),
    endDate: t.Optional(
      t.String({
        description:
          "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
      }),
    ),
    seoId: t.Optional(
      t.String({
        description:
          '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
      }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(
        [
          'TOP_SELLERS',
          'REVIEW_AVG_RATING_A',
          'REVIEW_AVG_RATING_D',
          'PRICE_FROM_A',
          'PRICE_FROM_D',
        ],
        {
          description:
            '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
          default: undefined,
        },
      ),
    ),
    startDate: t.Optional(
      t.String({
        description:
          "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
      }),
    ),
    subCatId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
      }),
    ),
    topX: t.Optional(TopXSchema),
  }),
  searchProductsResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            admission: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            available: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
            bookingEngineId: t.Optional(BookingEngineIdSchema),
            catIds: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  '**list** of unique numeric category identifiers for *this* product\n- the `categoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              }),
            ),
            code: t.Optional(
              t.String({ description: '**unique alphanumeric identifier** of *this* product' }),
            ),
            currencyCode: t.Optional(
              t.String({
                example: 'EUR',
                description:
                  "**indicator** of the currency in which *this* product's prices are displayed",
              }),
            ),
            duration: t.Optional(
              t.String({
                description: '**natural-language description** of the duration of *this* product',
              }),
            ),
            essential: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            merchantCancellable: t.Optional(
              t.Boolean({
                description:
                  'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
              }),
            ),
            merchantNetPriceFrom: t.Optional(MerchantNetPriceFromSchema),
            merchantNetPriceFromFormatted: t.Optional(MerchantNetPriceFromFormattedSchema),
            onRequestPeriod: t.Optional(OnRequestPeriodSchema),
            onSale: t.Optional(OnSaleSchema),
            panoramaCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**number** of panoramic images available for *this* product',
              }),
            ),
            pas: t.Optional(
              t.Union([
                t.Object(
                  {},
                  {
                    description:
                      '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
                  },
                ),
                t.Null(),
              ]),
            ),
            photoCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**number** of user photos published for *this* product',
              }),
            ),
            price: t.Optional(PriceSchema),
            priceFormatted: t.Optional(PriceFormattedSchema),
            primaryDestinationId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "**unique numeric identifier** of *this* product's primary destination",
              }),
            ),
            primaryDestinationName: t.Optional(
              t.String({
                description: "**natural-language name** of *this* product's primary destination",
              }),
            ),
            primaryDestinationUrlName: t.Optional(
              t.String({
                description: "**URL-formatted name** of *this* product's primary destination",
              }),
            ),
            primaryGroupId: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
            ),
            productUrlName: t.Optional(
              t.String({ description: '**URL-formatted name** of *this* product' }),
            ),
            rating: t.Optional(RatingSchema),
            reviewCount: t.Optional(ReviewCountSchema),
            rrp: t.Optional(RrpSchema),
            rrpformatted: t.Optional(RrpFormattedSchema),
            savingAmount: t.Optional(SavingAmountSchema),
            savingAmountFormated: t.Optional(SavingAmountFormatedSchema),
            shortDescription: t.Optional(
              t.String({
                description: '**HTML-formatted natural-language description** of *this* product',
              }),
            ),
            shortTitle: t.Optional(
              t.String({
                description:
                  '**short natural-language title** of *this* product (for use when there is a need to conserve space)',
              }),
            ),
            sortOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**sort order** for *this* product',
              }),
            ),
            specialOfferAvailable: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
            specialReservation: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
            specialReservationDetails: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            sslSupported: t.Optional(t.Unknown()),
            subCatIds: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  '**list** of unique numeric subcategory identifiers for *this* product\n- the `subcategoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              }),
            ),
            supplierCode: t.Optional(
              t.String({
                description:
                  "**unique identifier** of *this* product's supplier in text string format",
              }),
            ),
            supplierName: t.Optional(
              t.String({
                example: 'V Theater Group, LLC',
                description: "**natural-language name** of *this* product's supplier",
              }),
            ),
            thumbnailHiResURL: t.Optional(
              t.String({
                description: '**URL** for the high resolution thumbnail for *this* product',
              }),
            ),
            thumbnailURL: t.Optional(
              t.String({ description: "**URL** for *this* product's thumbnail image" }),
            ),
            title: t.Optional(
              t.String({ description: '**natural-language title** of *this* product' }),
            ),
            translationLevel: t.Optional(TranslationLevelSchema),
            uniqueShortDescription: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            videoCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'ignore (Viator only) – videos are not available to partners',
              }),
            ),
            webURL: t.Optional(WebURLSchema),
          }),
          { description: '**array** of product objects' },
        ),
      ),
    }),
  ]),
  searchProductsCodesHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  searchProductsCodesBody: t.Object({
    currencyCode: t.Optional(
      t.String({
        description: '**currency code** for the currency in which to display product pricing',
      }),
    ),
    productCodes: t.Optional(
      t.Array(t.String(), { description: '**array** of product codes to search for' }),
    ),
  }),
  searchProductsCodesResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            admission: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            bookingEngineId: t.Optional(BookingEngineIdSchema),
            catIds: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  '**list** of category identifiers *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              }),
            ),
            code: t.Optional(
              t.String({ description: '**unique alphanumeric identifier** of *this* product' }),
            ),
            currencyCode: t.Optional(
              t.String({
                description: "**currency** in which *this* product's pricing is displayed",
              }),
            ),
            duration: t.Optional(
              t.String({
                description: "**natural-language description** of *this* product's duration",
              }),
            ),
            essential: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            merchantCancellable: t.Optional(
              t.Boolean({
                description:
                  'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
              }),
            ),
            merchantNetPriceFrom: t.Optional(MerchantNetPriceFromSchema),
            merchantNetPriceFromFormatted: t.Optional(MerchantNetPriceFromFormattedSchema),
            onRequestPeriod: t.Optional(OnRequestPeriodSchema),
            onSale: t.Optional(OnSaleSchema),
            panoramaCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**number** of panoramic images available for *this* product',
              }),
            ),
            pas: t.Optional(
              t.Union([t.Object({}, { description: 'ignore (Viator only)' }), t.Null()]),
            ),
            photoCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**number** of user photos published for *this* product',
              }),
            ),
            price: t.Optional(PriceSchema),
            priceFormatted: t.Optional(
              t.String({
                description: "**currency-formatted suggested sell 'from' price** of *this* product",
              }),
            ),
            primaryDestinationId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "**unique numeric identifier** of *this* product's primary destination",
              }),
            ),
            primaryDestinationName: t.Optional(
              t.String({
                description: "**natural-language name** of *this* product's primary destination",
              }),
            ),
            primaryGroupId: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            rating: t.Optional(RatingSchema),
            reviewCount: t.Optional(ReviewCountSchema),
            rrp: t.Optional(RrpSchema),
            rrpformatted: t.Optional(RrpFormattedSchema),
            savingAmount: t.Optional(SavingAmountSchema),
            savingAmountFormated: t.Optional(SavingAmountFormatedSchema),
            shortDescription: t.Optional(
              t.String({
                example:
                  "Enjoy a fun filled day out, the whole family can enjoy Manly SEA LIFE Sanctuary! You'll see a vast array of marine life and meet some of Australia's most deadly animals. Learn all about these animals during the daily live shows and guided tours. The expert staff will share stories, interesting facts and answer all of your questions about these often misunderstood creatures.",
                description: '**natural-language description** of *this* product (short)',
              }),
            ),
            shortTitle: t.Optional(
              t.String({ description: '**natural-language title** (shortened) of *this* product' }),
            ),
            sortOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**sort order** for *this* search result',
              }),
            ),
            specialOfferAvailable: t.Optional(
              t.Boolean({
                description:
                  "**indicator**: `true` if a special offer is available for *this* product. If `true`, this means that the `specialOffer` field in the response from the [/product] service will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'",
              }),
            ),
            specialReservation: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
            specialReservationDetails: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            subCatIds: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  '**list** of subcategory identifiers that *this* product falls under \n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              }),
            ),
            supplierCode: t.Optional(
              t.String({ description: "**unique identifier** of *this* product's supplier" }),
            ),
            supplierName: t.Optional(
              t.String({ description: "**natural-language name** of *this* product's supplier" }),
            ),
            thumbnailHiResURL: t.Optional(
              t.String({
                description: "**URL** for *this* product's high-resolution thumbnail image",
              }),
            ),
            thumbnailURL: t.Optional(
              t.String({ description: "**URL** for *this* product's thumbnail image" }),
            ),
            title: t.Optional(
              t.String({ description: '**natural-language title** of *this* product' }),
            ),
            translationLevel: t.Optional(TranslationLevelSchema),
            uniqueShortDescription: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            videoCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'ignore (Viator only) – videos are not available to partners',
              }),
            ),
            webURL: t.Optional(WebURLSchema),
          }),
          { description: '**array** of product objects' },
        ),
      ),
    }),
  ]),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
