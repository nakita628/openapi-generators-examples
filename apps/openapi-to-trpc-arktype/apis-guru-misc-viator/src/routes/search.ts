import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BasicErrorModelSchema,
  BookingEngineIdSchema,
  MerchantNetPriceFromFormattedSchema,
  MerchantNetPriceFromSchema,
  OnRequestPeriodSchema,
  OnSaleSchema,
  PriceFormattedSchema,
  PriceSchema,
  RatingSchema,
  ReviewCountSchema,
  RrpFormattedSchema,
  RrpSchema,
  SavingAmountFormatedSchema,
  SavingAmountSchema,
  SearchFreetextResponseSchema,
  SortOrderSchema,
  TopXSchema,
  TranslationLevelSchema,
  WebURLSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearchFreetext: t.procedure
    .input(
      type({
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display product pricing information',
        ),
        'destId?': type('number.integer').describe(
          '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
        ),
        'searchTypes?': type("'PRODUCT' | 'DESTINATION' | 'ATTRACTION' | 'RECOMMENDATION'")
          .array()
          .describe(
            '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
          ),
        'sortOrder?': SortOrderSchema,
        'text?': type('string').describe('**text** to search for'),
        'topX?': TopXSchema,
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(SearchFreetextResponseSchema)
            .array()
            .describe('**array** of search results'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchProducts: t.procedure
    .input(
      type({
        'catId?': type('number.integer').describe(
          '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
        ),
        'currencyCode?': type('string').describe('**currency** in which to display product prices'),
        'destId?': type('number.integer').describe(
          '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
        ),
        'endDate?': type('string').describe(
          "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
        ),
        'seoId?': type('string').describe(
          '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
        ),
        'sortOrder?': type(
          "'TOP_SELLERS' | 'REVIEW_AVG_RATING_A' | 'REVIEW_AVG_RATING_D' | 'PRICE_FROM_A' | 'PRICE_FROM_D'",
        ).describe(
          '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
        ),
        'startDate?': type('string').describe(
          "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
        ),
        'subCatId?': type('number.integer').describe(
          '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
        ),
        'topX?': TopXSchema,
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'admission?': type('string | null').describe('ignore (Viator only)'),
              'available?': type('boolean').describe('ignore (Viator only)'),
              'bookingEngineId?': BookingEngineIdSchema,
              'catIds?': type('number.integer[]').describe(
                '**list** of unique numeric category identifiers for *this* product\n- the `categoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
              'code?': type('string').describe(
                '**unique alphanumeric identifier** of *this* product',
              ),
              'currencyCode?': type('string').describe(
                "**indicator** of the currency in which *this* product's prices are displayed",
              ),
              'duration?': type('string').describe(
                '**natural-language description** of the duration of *this* product',
              ),
              'essential?': type('string | null').describe('ignore (Viator only)'),
              'merchantCancellable?': type('boolean').describe(
                'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
              ),
              'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
              'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
              'onRequestPeriod?': OnRequestPeriodSchema,
              'onSale?': OnSaleSchema,
              'panoramaCount?': type('number.integer').describe(
                '**number** of panoramic images available for *this* product',
              ),
              'pas?': type(type({}))
                .or('null')
                .describe(
                  '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
                ),
              'photoCount?': type('number.integer').describe(
                '**number** of user photos published for *this* product',
              ),
              'price?': PriceSchema,
              'priceFormatted?': PriceFormattedSchema,
              'primaryDestinationId?': type('number.integer').describe(
                "**unique numeric identifier** of *this* product's primary destination",
              ),
              'primaryDestinationName?': type('string').describe(
                "**natural-language name** of *this* product's primary destination",
              ),
              'primaryDestinationUrlName?': type('string').describe(
                "**URL-formatted name** of *this* product's primary destination",
              ),
              'primaryGroupId?': type('number.integer').describe('ignore (Viator only)'),
              'productUrlName?': type('string').describe(
                '**URL-formatted name** of *this* product',
              ),
              'rating?': RatingSchema,
              'reviewCount?': ReviewCountSchema,
              'rrp?': RrpSchema,
              'rrpformatted?': RrpFormattedSchema,
              'savingAmount?': SavingAmountSchema,
              'savingAmountFormated?': SavingAmountFormatedSchema,
              'shortDescription?': type('string').describe(
                '**HTML-formatted natural-language description** of *this* product',
              ),
              'shortTitle?': type('string').describe(
                '**short natural-language title** of *this* product (for use when there is a need to conserve space)',
              ),
              'sortOrder?': type('number.integer').describe('**sort order** for *this* product'),
              'specialOfferAvailable?': type('boolean').describe('ignore (Viator only)'),
              'specialReservation?': type('boolean').describe('ignore (Viator only)'),
              'specialReservationDetails?': type('string | null').describe('ignore (Viator only)'),
              'sslSupported?': type('unknown').describe('ignore (Viator only)'),
              'subCatIds?': type('number.integer[]').describe(
                '**list** of unique numeric subcategory identifiers for *this* product\n- the `subcategoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
              'supplierCode?': type('string').describe(
                "**unique identifier** of *this* product's supplier in text string format",
              ),
              'supplierName?': type('string').describe(
                "**natural-language name** of *this* product's supplier",
              ),
              'thumbnailHiResURL?': type('string').describe(
                '**URL** for the high resolution thumbnail for *this* product',
              ),
              'thumbnailURL?': type('string').describe(
                "**URL** for *this* product's thumbnail image",
              ),
              'title?': type('string').describe('**natural-language title** of *this* product'),
              'translationLevel?': TranslationLevelSchema,
              'uniqueShortDescription?': type('string | null').describe('ignore (Viator only)'),
              'videoCount?': type('number.integer').describe(
                'ignore (Viator only) – videos are not available to partners',
              ),
              'webURL?': WebURLSchema,
            }),
          )
            .array()
            .describe('**array** of product objects'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchProductsCodes: t.procedure
    .input(
      type({
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display product pricing',
        ),
        'productCodes?': type('string[]').describe('**array** of product codes to search for'),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'admission?': type('string | null').describe('ignore (Viator only)'),
              'bookingEngineId?': BookingEngineIdSchema,
              'catIds?': type('number.integer[]').describe(
                '**list** of category identifiers *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
              'code?': type('string').describe(
                '**unique alphanumeric identifier** of *this* product',
              ),
              'currencyCode?': type('string').describe(
                "**currency** in which *this* product's pricing is displayed",
              ),
              'duration?': type('string').describe(
                "**natural-language description** of *this* product's duration",
              ),
              'essential?': type('string | null').describe('ignore (Viator only)'),
              'merchantCancellable?': type('boolean').describe(
                'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
              ),
              'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
              'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
              'onRequestPeriod?': OnRequestPeriodSchema,
              'onSale?': OnSaleSchema,
              'panoramaCount?': type('number.integer').describe(
                '**number** of panoramic images available for *this* product',
              ),
              'pas?': type(type({})).or('null').describe('ignore (Viator only)'),
              'photoCount?': type('number.integer').describe(
                '**number** of user photos published for *this* product',
              ),
              'price?': PriceSchema,
              'priceFormatted?': type('string').describe(
                "**currency-formatted suggested sell 'from' price** of *this* product",
              ),
              'primaryDestinationId?': type('number.integer').describe(
                "**unique numeric identifier** of *this* product's primary destination",
              ),
              'primaryDestinationName?': type('string').describe(
                "**natural-language name** of *this* product's primary destination",
              ),
              'primaryGroupId?': type('string | null').describe('ignore (Viator only)'),
              'rating?': RatingSchema,
              'reviewCount?': ReviewCountSchema,
              'rrp?': RrpSchema,
              'rrpformatted?': RrpFormattedSchema,
              'savingAmount?': SavingAmountSchema,
              'savingAmountFormated?': SavingAmountFormatedSchema,
              'shortDescription?': type('string').describe(
                '**natural-language description** of *this* product (short)',
              ),
              'shortTitle?': type('string').describe(
                '**natural-language title** (shortened) of *this* product',
              ),
              'sortOrder?': type('number.integer').describe(
                '**sort order** for *this* search result',
              ),
              'specialOfferAvailable?': type('boolean').describe(
                "**indicator**: `true` if a special offer is available for *this* product. If `true`, this means that the `specialOffer` field in the response from the [/product] service will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'",
              ),
              'specialReservation?': type('boolean').describe('ignore (Viator only)'),
              'specialReservationDetails?': type('string | null').describe('ignore (Viator only)'),
              'subCatIds?': type('number.integer[]').describe(
                '**list** of subcategory identifiers that *this* product falls under \n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
              'supplierCode?': type('string').describe(
                "**unique identifier** of *this* product's supplier",
              ),
              'supplierName?': type('string').describe(
                "**natural-language name** of *this* product's supplier",
              ),
              'thumbnailHiResURL?': type('string').describe(
                "**URL** for *this* product's high-resolution thumbnail image",
              ),
              'thumbnailURL?': type('string').describe(
                "**URL** for *this* product's thumbnail image",
              ),
              'title?': type('string').describe('**natural-language title** of *this* product'),
              'translationLevel?': TranslationLevelSchema,
              'uniqueShortDescription?': type('string | null').describe('ignore (Viator only)'),
              'videoCount?': type('number.integer').describe(
                'ignore (Viator only) – videos are not available to partners',
              ),
              'webURL?': WebURLSchema,
            }),
          )
            .array()
            .describe('**array** of product objects'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
