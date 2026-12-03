import { t } from 'elysia'

export const _401UNAUTHORIZEDSchema = t.Object({
  code: t.Optional(t.Literal('UNAUTHORIZED')),
  message: t.Optional(t.Literal('Invalid API key')),
  timestamp: t.Optional(
    t.String({
      description: 'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n',
    }),
  ),
  trackingId: t.Optional(t.String({ description: 'Tracking identifier for this error response' })),
})

export const _406NOTACCEPTABLESchema = t.Object({
  code: t.Optional(t.Literal('INVALID_HEADER_VALUE')),
  message: t.Optional(
    t.String({
      description:
        "Describes which in-header parameter was not acceptable to this system; e.g., 'Invalid value for header: exp-api-key'",
    }),
  ),
  timestamp: t.Optional(
    t.String({
      description: 'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n',
    }),
  ),
  trackingId: t.Optional(t.String({ description: 'Tracking identifier for this error response' })),
})

export const _500INTERNALSERVERERRORSchema = t.Object({
  code: t.Optional(t.Literal('INTERNAL_SERVER_ERROR')),
  message: t.Optional(t.Literal('Internal server error')),
  timestamp: t.Optional(
    t.String({
      description: 'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n',
    }),
  ),
  trackingId: t.Optional(t.String({ description: 'Tracking identifier for this error response' })),
})

export const _503SERVICEUNAVAILABLESchema = t.Object({
  code: t.Optional(t.Literal('SERVICE_UNAVAILABLE')),
  message: t.Optional(t.Literal('Internal server error')),
  timestamp: t.Optional(
    t.String({ description: 'Timestamp of the request\ne.g.: `2019-09-17T03:20:45.737043Z`\n' }),
  ),
  trackingId: t.Optional(t.String({ description: 'Tracking identifier for this error response' })),
})

export const RefundDetailsSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({
        description:
          'Three-letter code indicating the currency in which `itemPrice` and `refundAmount` are displayed',
      }),
    ),
    itemPrice: t.Optional(
      t.Number({ description: 'The merchant net price at the time this product was booked' }),
    ),
    refundAmount: t.Optional(
      t.Number({
        description:
          'Numeric currency amount that will be refunded if this booking is cancelled now',
      }),
    ),
    refundPercentage: t.Optional(
      t.Number({
        description:
          'Percentage of the item price that will be refunded if this booking is cancelled now',
      }),
    ),
  },
  {
    description:
      'Details of the refund\n\n**Note**: Bookings that have not been confirmed by the supplier and have a status of `"PENDING"` will report an `itemPrice`, `refundAmount` and `refundPercentage` of `0`, as no fees are charged until the booking has been accepted by the supplier and its status is `"CONFIRMED"`.\n',
  },
)

export const CancelBookingQuoteResponseSchema = t.Object({
  bookingId: t.Optional(
    t.String({ description: 'The booking reference number, prepended with `BR-`' }),
  ),
  refundDetails: t.Optional(RefundDetailsSchema),
  status: t.Optional(
    t.UnionEnum(['CANCELLABLE', 'CANCELLED', 'NOT_CANCELLABLE'], {
      description:
        "String indicating the cancellation status of this itinerary item:\n\n  * `CANCELLABLE` - this booking is available to be cancelled\n  * `CANCELLED` - this booking has already been cancelled\n  * `NOT_CANCELLABLE` - this booking cannot be cancelled (because the product's operation date is now in the past)\n",
      default: undefined,
    }),
  ),
})

export const CancelBookingResponseSchema = t.Object({
  bookingId: t.Optional(
    t.String({
      example: 'BR-580254558',
      description: 'Booking reference number for this booking, prepended with `BR-`',
    }),
  ),
  reason: t.Optional(t.UnionEnum(['ALREADY_CANCELLED', 'NOT_CANCELLABLE'], { default: undefined })),
  status: t.Optional(
    t.UnionEnum(['ACCEPTED', 'DECLINED'], {
      example: 'DECLINED',
      description:
        'String indicating the outcome of the booking cancellation request.\n\n  * `ACCEPTED`: The cancellation was successful\n  * `DECLINED`: The cancellation failed\n',
      default: undefined,
    }),
  ),
})

export const CancellationReasonSchema = t.Object({
  cancellationReasonCode: t.Optional(
    t.String({
      example: 'Customer_Service.Weather',
      description: 'Machine-interpretable identification code for this cancellation',
    }),
  ),
  cancellationReasonText: t.Optional(
    t.String({
      example: 'The weather conditions were unsuitable',
      description: 'Natural-language description of this cancellation reason',
    }),
  ),
})

export const CancellationReasonsResponseSchema = t.Object({
  reasons: t.Optional(
    t.Array(CancellationReasonSchema, {
      description:
        'Array of cancellation reason codes and their asssociated texts for display to the user',
    }),
  ),
})

export const CancellationRequestSchema = t.Object({
  reasonCode: t.Optional(
    t.String({
      example: 'Customer_Service.I_canceled_my_entire_trip',
      description:
        'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
    }),
  ),
})

export const SearchFreetextResponseSchema = t.Object({
  searchType: t.Optional(
    t.UnionEnum(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION'], {
      description:
        '**indicator** of the entity type for *this* result that is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
      default: undefined,
    }),
  ),
  sortOrder: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: '**sort order** for *this* data object' }),
  ),
})

export const WebURLSchema = t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()])

export const SearchFreetextResponseAttractionSchema = t.Intersect([
  SearchFreetextResponseSchema,
  t.Object({
    data: t.Optional(
      t.Object(
        {
          attractionCity: t.Optional(
            t.Number({ description: 'City in which this attraction is located' }),
          ),
          attractionLatitude: t.Optional(
            t.Number({ description: "Latitude of this attraction's location" }),
          ),
          attractionLongitude: t.Optional(
            t.Number({ description: "Longitude of this attraction's location" }),
          ),
          attractionState: t.Optional(
            t.Number({ description: 'State in which this attraction is located' }),
          ),
          attractionStreetAddress: t.Optional(
            t.Number({ description: 'Street address of this attraction' }),
          ),
          descriptionIntro: t.Optional(t.String({ description: 'Description introduction text' })),
          descriptionText: t.Optional(t.String({ description: 'Description of this attraction' })),
          destinationId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Destination ID for the destination in which this attraction is located',
            }),
          ),
          editorsPick: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          keywordCount: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          keywords: t.Optional(
            t.Array(t.String({ description: 'ignore (Viator only)' }), {
              description: 'ignore (Viator only)',
            }),
          ),
          overviewSummary: t.Optional(
            t.String({ description: 'HTML-formatted summary overview of this attraction' }),
          ),
          pagePrimaryLanguage: t.Optional(
            t.String({ description: 'Language of the natural-language elements in this response' }),
          ),
          pageTitle: t.Optional(t.String({ description: 'Title of page' })),
          pageUrlName: t.Optional(t.String({ description: 'URL path fragment for attraction' })),
          panoramaCount: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          photoCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of photos available for this attraction',
            }),
          ),
          primaryDestinationId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Primary destination ID for the destination in which this attraction is located',
            }),
          ),
          primaryDestinationName: t.Optional(
            t.String({
              description:
                'Primary destination ID for the destination in which this attraction is located',
            }),
          ),
          primaryDestinationUrlName: t.Optional(
            t.String({ description: 'Name of primary destination for this attraction' }),
          ),
          productCount: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          publishedDate: t.Optional(
            t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
          ),
          rating: t.Optional(t.Number({ description: 'Numeric rating for this attraction' })),
          reviewCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of reviews for this attraction',
            }),
          ),
          seoId: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          seoType: t.Optional(t.String({ description: 'Type of result; i.e. `"ATTRACTION"`' })),
          showPhotos: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          showReviews: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          sortOrder: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          tabTitle: t.Optional(t.String({ description: 'Tab title for this attraction' })),
          thumbnailHiResURL: t.Optional(
            t.String({ description: 'URL for high-resolution image for this attraction' }),
          ),
          thumbnailURL: t.Optional(
            t.String({ description: 'URL for medium-resolution image for this attraction' }),
          ),
          title: t.Optional(t.String({ description: 'Title of this attraction' })),
          userName: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          webURL: t.Optional(WebURLSchema),
        },
        { description: '**object** detailing **an attraction** that matches the search criteria' },
      ),
    ),
  }),
])

export const DestinationTypeSchema = t.UnionEnum(['CITY', 'COUNTRY', 'REGION'], {
  description:
    '**destination type specifier**\n- `"COUNTRY"`: destination is a country\n- `"REGION"`: destination is a recognized region of a country, such as a state, island within a country, stretch of coastline, etc.\n- `"CITY"`: destination is a city\n',
  default: undefined,
})

export const IataCodeSchema = t.Union([
  t.String({
    description:
      "**IATA airport code** for the destination\n- a three-letter code defined by the International Air Transport Association (IATA) used to identify many airports around the world\n- the IATA code is also known as an 'IATA location identifier', 'IATA station code' or simply a 'location identifier'\n- the IATA code is &lt;u&gt;not available&lt;/u&gt; for destinations with a destination type of `'COUNTRY'` or `'REGION'`, as there could be more than one airport within a destination\n",
  }),
  t.Null(),
])

export const SearchFreetextResponseDestinationSchema = t.Intersect([
  SearchFreetextResponseSchema,
  t.Object({
    data: t.Optional(
      t.Object(
        {
          defaultCurrencyCode: t.Optional(
            t.String({
              description: '**currency code** for the currency in which pricing is displayed',
            }),
          ),
          destinationId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
            }),
          ),
          destinationName: t.Optional(
            t.String({ description: '**natural-language name** of the destination' }),
          ),
          destinationType: t.Optional(DestinationTypeSchema),
          destinationUrlName: t.Optional(t.String({ description: 'ignore - (Viator only)' })),
          iataCode: t.Optional(IataCodeSchema),
          latitude: t.Optional(
            t.Number({ description: "**latitude component** of the destination's geolocation" }),
          ),
          longitude: t.Optional(
            t.Number({ description: "**longitude component** of the destination's geolocation" }),
          ),
          lookupId: t.Optional(
            t.String({
              description:
                "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
            }),
          ),
          parentId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: "**unique numeric identifier** of the destination's parent destination",
            }),
          ),
          selectable: t.Optional(t.Boolean({ description: 'ignore - (Viator only)' })),
          sortOrder: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: '**sort order** for this response',
            }),
          ),
          timeZone: t.Optional(t.String({ description: '**time zone** of the destination' })),
        },
        { description: '**object** detailing **a destination** that matches the search criteria' },
      ),
    ),
  }),
])

export const BookingEngineIdSchema = t.UnionEnum(
  ['FreesaleBE', 'UnconditionalBE', 'DeferredCRMBE', 'FreesaleOnRequestBE'],
  {
    description:
      '**booking type specifier** for *this* product that indicates whether the booking will be `CONFIRMED` immediately or if it will remain `PENDING` even after the booking has been made\n\n*one of* the following:\n- `"FreesaleBE"` – *this* product will be confirmed immediately and the supplier will be sent a notification\n- `"UnconditionalBE"` - *this* product will be confirmed immediately and the supplier will not be notified\n- `"DeferredCRMBE"` - *this* product is an on-request product and will not be confirmed immediately. *this* product will have a `PENDING` status after it is booked, to be confirmed by the supplier within the time specified in the `hoursConfirmed` field available in the booking response and post-booking services\n- `"FreesaleOnRequestBE"` - *this* product is freesale up until a certain number of days before the travel date, referred to as the *on-request period*.\n\nIf a booking is made within the on-request period, *this* product will be an on-request product. Once the booking has been made, the `bookingEngineId` will change to either `"FreesaleOnRequestBE:OnRequest"` or `"FreesaleOnRequestBE:Freesold"` depending on the travel date and the on-request period                        \n',
    default: undefined,
  },
)

export const MerchantNetPriceFromSchema = t.Number({
  description:
    "Numeric 'from' (lowest possible) price that Viator will invoice the merchant for the sale of this product, excluding the transaction fee; i.e. the merchant net rate\n\nFor more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n",
})

export const MerchantNetPriceFromFormattedSchema = t.String({
  description:
    "Currency-formatted 'from' (lowest possible) price that Viator will invoice the merchant for the sale of this product, excluding the transaction fee (i.e. the merchant net rate)\n\nFor more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n",
})

export const OnRequestPeriodSchema = t.Union([
  t.Integer({
    maximum: 9007199254740991,
    description:
      "**number** of hours before the travel date that *this* product will be 'on-request' for\n- this field will contain a value if the `bookingEngineId` is `'FreesaleOnRequestBE'`\n- an `onRequestPeriod` of 48 hours means that *this* product is freesale up until 48 hours before the travel date, and is on-request for 48 hours or less until the travel date\n- **note**: 'hours in advance' (the number of hours a product is available for booking before the travel date) may also affect this; however, this value is not available in the API\n",
  }),
  t.Null(),
])

export const OnSaleSchema = t.Boolean({ description: 'Ignore (Viator only)\n' })

export const PriceSchema = t.Number({
  description:
    "**suggested sell ('from') price** for this product in the currency set in the `currencyCode` parameter. This is the cheapest sell price, taking into consideration off-peak periods and discounts on larger groups.\n\n\n  - For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
})

export const PriceFormattedSchema = t.String({
  description:
    "**currency-formatted suggested sell ('from') price** for this product in the currency set in the `currencyCode` parameter\n\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
})

export const RatingSchema = t.Number({
  description:
    '**average user rating** of *this* product\n\nusers rate products by assigning a star-rating from 1-5; this value shows the average of the star ratings provided by users;\n\nthe `ratingCounts` associative array in this response provides a breakdown of how many submissions for each star rating have been received\n',
})

export const ReviewCountSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    '**number** of user reviews that have been submitted by users for *this* product\n\nIf your account has been configured to limit the number of reviews you can receive, this value will never be higher than that. Otherwise, this value will show the total number of reviews available for this product. If there are more than 24 reviews available, you will need to use the [/product/reviews](#operation/productReviews) service to retrieve the remainder of the reviews.\n',
})

export const RrpSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    '**numeric original price** for this product if the product is on special / a discount has been applied. `0` if there is no discount on this product. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.',
})

export const RrpFormattedSchema = t.String({
  description:
    '**currency-formatted original price** for this product if the product is on special / a discount has been applied. Empty string if there is no discount on this product. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.',
})

export const SavingAmountSchema = t.String({ description: 'Ignore (Viator only)\n' })

export const SavingAmountFormatedSchema = t.String({ description: 'Ignore (Viator only)\n' })

export const SpecialOfferAvailableSchema = t.Boolean({
  description:
    "**indicator**: `true` if a special offer is available for *this* product. If `true` the `specialOffer` field will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.",
})

export const TranslationLevelSchema = t.UnionEnum([0, 80, 100], {
  description:
    '**numeric indicator** of the language translation level for *this* product that is one of:\n- `0`: no translation (English only)\n- `80`: full machine translation\n- `100`: full human translation\n\nSee: [Working with human and machine translations](#section/Appendices/Working-with-human-and-machine-translations) for more information\n',
  default: undefined,
})

export const SearchFreetextResponseProductSchema = t.Intersect([
  SearchFreetextResponseSchema,
  t.Object({
    data: t.Optional(
      t.Object(
        {
          admission: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          attractionLatitude: t.Optional(
            t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
          ),
          attractionLongitude: t.Optional(
            t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
          ),
          available: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          bookingEngineId: t.Optional(BookingEngineIdSchema),
          catIds: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991 }), {
              description:
                '**list** of unique numeric product category identifiers \n- `categoryId` is available for the destination from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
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
            t.String({ description: '**natural-language duration** of *this* product' }),
          ),
          essential: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          merchantCancellable: t.Optional(
            t.Boolean({
              description:
                'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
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
            t.Object(
              {},
              {
                description:
                  '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
              },
            ),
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
              description: "**unique numeric identifier** of *this* product's primary destination",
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
          primaryGroupId: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          productURLName: t.Optional(
            t.String({ description: '**URL-formatted name** of *this* product' }),
          ),
          publishedDate: t.Optional(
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
              description: '**natural-language description** (shortened) of *this* product',
            }),
          ),
          shortTitle: t.Optional(
            t.String({ description: '**natural-language title** (shortened) of *this* product' }),
          ),
          sortOrder: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          specialOfferAvailable: t.Optional(SpecialOfferAvailableSchema),
          specialReservation: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          specialReservationDetails: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          sslSupported: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          subCatIds: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991 }), {
              description:
                '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from [/taxonomy/categories](#operation/taxonomyCategories) service"\n',
            }),
          ),
          supplierCode: t.Optional(
            t.String({ description: "**unique identifier** of *this* product's supplier" }),
          ),
          supplierName: t.Optional(
            t.String({ description: "**natural-language name** of *this* product's supplier" }),
          ),
          thumbnailHiResURL: t.Optional(
            t.String({ description: '**high-resolution thumbnail image URL** for *this* product' }),
          ),
          thumbnailURL: t.Optional(
            t.String({ description: "**URL** of *this* product's thumbnail image" }),
          ),
          title: t.Optional(
            t.String({ description: '**natural-language title** of *this* product' }),
          ),
          translationLevel: t.Optional(TranslationLevelSchema),
          uniqueShortDescription: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          videoCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'ignore (Viator only) – videos are not available to partners',
            }),
          ),
          webURL: t.Optional(WebURLSchema),
        },
        { description: '**object** detailing a **product** that matches the search criteria' },
      ),
    ),
  }),
])

export const SearchFreetextResponseRecommendationSchema = t.Intersect([
  SearchFreetextResponseSchema,
  t.Object({
    data: t.Optional(
      t.Object(
        {
          attractionCity: t.Optional(
            t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
          ),
          attractionLatitude: t.Optional(
            t.Union([t.Number({ description: 'ignore (Viator only)' }), t.Null()]),
          ),
          attractionLongitude: t.Optional(
            t.Union([t.Number({ description: 'ignore (Viator only)' }), t.Null()]),
          ),
          attractionState: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          attractionStreetAddress: t.Optional(
            t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
          ),
          descriptionIntro: t.Optional(
            t.String({ description: 'Introductory text for this recommendation' }),
          ),
          descriptionText: t.Optional(t.String({ description: 'Text for this recommendation' })),
          destinationId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Destination Id for the destination of this recommendation',
            }),
          ),
          editorsPick: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          keywordCount: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          keywords: t.Optional(
            t.Array(t.String({ description: 'ignore (Viator only)' }), {
              description: 'ignore (Viator only)',
            }),
          ),
          overviewSummary: t.Optional(
            t.String({ description: 'HTML-formatted overview of recommendation' }),
          ),
          pagePrimaryLanguage: t.Optional(
            t.String({ description: 'language for the natural-language text in this response' }),
          ),
          pageTitle: t.Optional(t.String({ description: 'Title of this page' })),
          pageUrlName: t.Optional(
            t.String({ description: 'URL path fragment for this recommendation' }),
          ),
          panoramaCount: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          photoCount: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          primaryDestinationId: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Destination Id for the primary destination of this recommendation',
            }),
          ),
          primaryDestinationName: t.Optional(
            t.String({ description: 'Name of primary destination for this recommendation' }),
          ),
          primaryDestinationUrlName: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          productCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of products that this recommendation refers to',
            }),
          ),
          publishedDate: t.Optional(
            t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
          ),
          rating: t.Optional(
            t.Number({ description: 'Numeric average rating for this recommendation' }),
          ),
          reviewCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'number of reviews for this recommendation',
            }),
          ),
          seoId: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          seoType: t.Optional(
            t.String({ description: 'Type of response; i.e. `"RECOMMENDATION"`' }),
          ),
          showPhotos: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          showReviews: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
          sortOrder: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
          ),
          tabTitle: t.Optional(t.String({ description: 'Tab-title for this recommendation' })),
          thumbnailHiResURL: t.Optional(
            t.String({ description: 'URL for the high-resolution image for this recommendation' }),
          ),
          thumbnailURL: t.Optional(
            t.String({ description: 'URL for medium-resolution image for this recommendation' }),
          ),
          title: t.Optional(t.String({ description: 'Title of this recommendation' })),
          userName: t.Optional(t.String({ description: 'ignore (Viator only)' })),
          webURL: t.Optional(WebURLSchema),
        },
        {
          description: '**object** detailing a **recommendation** that matches the search criteria',
        },
      ),
    ),
  }),
])

export const AgeBandIdSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    '**unique numeric identifier** for the age band\n- See: [Working with age bands](#section/Appendices/Working-with-age-bands)\n',
})

export const BandIdSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    '**unique numeric identifier** for the age band\n- See: [Working with age bands](#section/Appendices/Working-with-age-bands)\n',
})

export const BasicErrorModelSchema = t.Object({
  dateStamp: t.Optional(
    t.Union([t.String({ description: '**timestamp** of *this* response' }), t.Null()]),
  ),
  errorCodes: t.Optional(
    t.Union([
      t.Array(t.String(), {
        example: [],
        description:
          '**array** of error codes pertaining to *this* error\n- See: [Viator API error codes](#section/Appendices/Viator-API-error-codes) for a list of possible error codes\n',
      }),
      t.Null(),
    ]),
  ),
  errorMessage: t.Optional(
    t.Union([
      t.Array(t.Unknown(), { description: '**array** of error message strings' }),
      t.Null(),
    ]),
  ),
  errorMessageText: t.Optional(
    t.Union([
      t.String({ description: '**array** of error message strings in plain text' }),
      t.Null(),
    ]),
  ),
  errorName: t.Optional(
    t.Union([t.String({ description: '**name** of *this* type of error' }), t.Null()]),
  ),
  errorReference: t.Optional(
    t.Union([t.String({ description: '**reference number** of *this* error' }), t.Null()]),
  ),
  errorType: t.Optional(
    t.Union([t.String({ description: '**code** specifying the type of error' }), t.Null()]),
  ),
  extraInfo: t.Optional(t.Union([t.Object({}, { description: 'ignore (Viator only)' }), t.Null()])),
  extraObject: t.Optional(
    t.Union([t.Object({}, { description: 'ignore (Viator only)' }), t.Null()]),
  ),
  success: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "**boolean indicator** of *this* request's outcome\n- `true`: the request was successful with no errors\n- `false`: an error was encountered\n",
      }),
      t.Null(),
    ]),
  ),
  totalCount: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: '**number** of results available for *this* service\n',
      }),
      t.Null(),
    ]),
  ),
  vmid: t.Optional(
    t.Union([
      t.String({
        description: '**unique numeric id** of the server that processed *this* request',
      }),
      t.Null(),
    ]),
  ),
})

export const BookingEngineIdResponseSchema = t.UnionEnum(['UF', 'OR', 'FO'], {
  description:
    '[booking type indicator](#section/Key-concepts/Booking-concepts) that indicates whether the booking will be `CONFIRMED` immediately or if it will remain `PENDING` even after the booking has been made\n\n*one of* the following:\n- `"UF"` (FreesaleBE and UnconditionalBE) – this booking will be confirmed immediately\n- `"OR"` (DeferredCRMBE) – the booked product is an on-request product, will not be confirmed immediately and will have a `PENDING` status after it is booked, to be confirmed by the supplier within the time specified in the `hoursConfirmed` field available in the booking response and post-booking services\n- `"FO"` (FreesaleOnRequestBE) – the booked product is freesale up until a certain number of days before the travel date, referred to as the *on-request period*.\n',
  default: undefined,
})

export const BookingStatusItemSchema = t.Object(
  {
    amended: t.Optional(
      t.Boolean({ description: "**indicator**: `true` if *this* item's booking has been amended" }),
    ),
    cancelled: t.Optional(
      t.Boolean({
        description: "**indicator**: `true` if *this* item's booking has been cancelled",
      }),
    ),
    confirmed: t.Optional(
      t.Boolean({ description: "**indicator**: `true` if *this* item's booking is confirmed" }),
    ),
    failed: t.Optional(
      t.Boolean({ description: "**indicator**: `true` if *this* item's booking has failed" }),
    ),
    level: t.Optional(
      t.UnionEnum(['ITEM', 'ITINERARY'], {
        description: "**level** of *this* item's booking status",
        default: undefined,
      }),
    ),
    pending: t.Optional(
      t.Boolean({ description: "**indicator**: `true` if *this* item's booking is pending" }),
    ),
    status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "**numeric identifier** of *this* item's booking status",
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          "**natural-language description** of *this* item's booking status; e.g., 'Waiting to be booked'",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'WAITING',
          'CONFIRMED',
          'UNAVAILABLE',
          'PENDING',
          'FAILED',
          'CANCELLED',
          'EXPIRED',
          'AMENDED',
          'PENDING_AMEND',
          'REJECTED',
          'ON_HOLD',
        ],
        {
          description:
            "**specifier** of *this* item's booking status\n* See: [bookingStatus fields and meanings](#section/Appendices/bookingStatus-field-values-and-meanings)\n",
          default: undefined,
        },
      ),
    ),
  },
  { description: '**object** containing item booking status information' },
)

export const BookingStatusItinerarySchema = t.Object(
  {
    amended: t.Optional(
      t.Boolean({
        description: "**indicator**: `true` if *this* itinerary's booking has been amended",
      }),
    ),
    cancelled: t.Optional(
      t.Boolean({
        description: "**indicator**: `true` if *this* itinerary's booking has been cancelled",
      }),
    ),
    confirmed: t.Optional(
      t.Boolean({
        description: "**indicator**: `true` if *this* itinerary's booking is confirmed",
      }),
    ),
    failed: t.Optional(
      t.Boolean({ description: "**indicator**: `true` if *this* itinerary's booking has failed" }),
    ),
    level: t.Optional(
      t.UnionEnum(['ITEM', 'ITINERARY'], {
        description: "**level** of *this* itinerary's booking status",
        default: undefined,
      }),
    ),
    pending: t.Optional(
      t.Boolean({ description: "**indicator**: `true` if *this* itinerary's booking is pending" }),
    ),
    status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "**numeric identifier** of *this* itinerary's booking status",
      }),
    ),
    text: t.Optional(
      t.String({
        description: "**natural-language description** of *this* itinerary's booking status",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['WAITING', 'CONFIRMED', 'PENDING', 'FAILED', 'CANCELLED', 'AMENDED', 'PENDING_AMEND'],
        {
          description:
            "**specifier** of *this* itinerary's booking status\n* See: [bookingStatus fields and meanings](#section/Appendices/bookingStatus-field-values-and-meanings)\n",
          default: undefined,
        },
      ),
    ),
  },
  { description: '**object** containing itinerary booking status information' },
)

export const CurrencyCodeSchema = t.String({
  example: 'USD',
  description:
    'Three-letter code indicating the currency in which `itemPrice` and `refundAmount` are displayed',
})

export const PhotoObjectSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '**HTML-formatted caption** for *this* photograph\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
      }),
    ),
    editorsPick: t.Optional(
      t.Boolean({
        description:
          "**indicator**: `true` if *this* photograph has been tagged as an *editor's pick*; i.e., can be given preference for display",
      }),
    ),
    ownerAvatarURL: t.Optional(
      t.Union([
        t.String({
          description: '**URL** for the avatar image of the user that submitted *this* photograph',
        }),
        t.Null(),
      ]),
    ),
    ownerCountry: t.Optional(
      t.Union([
        t.String({ description: '**country** in which the owner of *this* photograph is located' }),
        t.Null(),
      ]),
    ),
    ownerId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '**unique numeric identifier** of the user that owns the photograph',
      }),
    ),
    ownerName: t.Optional(
      t.String({
        description: "**handle** of the user that submitted *this* photograph; e.g., 'Husker1k'",
      }),
    ),
    photoHiResURL: t.Optional(
      t.String({ description: '**URL** of the high-resolution version of *this* photograph' }),
    ),
    photoId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '**unique numeric identifier** of *this* photograph',
      }),
    ),
    photoMediumResURL: t.Optional(
      t.String({ description: '**URL** of the medium-resolution version of *this* photograph' }),
    ),
    photoURL: t.Optional(
      t.String({ description: '**URL** for the standard-resolution version of *this* photograph' }),
    ),
    productCode: t.Optional(
      t.String({ description: '**product code** for the product that *this* photograph is of' }),
    ),
    productTitle: t.Optional(
      t.String({
        description:
          "**natural-language title** of the product associated with *this* photograph; e.g., 'Sydney and Bondi Hop-on Hop-off Tour'",
      }),
    ),
    productUrlName: t.Optional(
      t.String({
        description:
          '**URL-formatted title** of the product associated with *this* photograph; e.g., `Sydney-and-Bondi-Hop-on-Hop-off-Tour`',
      }),
    ),
    sortOrder: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '**sort order** for *this* photograph; e.g., `3`',
      }),
    ),
    sslSupported: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
    thumbnailURL: t.Optional(
      t.String({ description: "**URL** of *this* product's thumbnail image" }),
    ),
    timeUploaded: t.Optional(
      t.String({ description: '**date** on which *this* photograph was submitted' }),
    ),
    title: t.Optional(t.String({ description: '**title** of *this* photograph' })),
  },
  { description: '**object** detailing a single photo from a user' },
)

export const RatingCountsSchema = t.Object(
  {
    '1': t.Optional(t.Number({ description: 'Number of reviews with a one star rating' })),
    '2': t.Optional(t.Number({ description: 'Number of reviews with a two star rating' })),
    '3': t.Optional(t.Number({ description: 'Number of reviews with a three star rating' })),
    '4': t.Optional(t.Number({ description: 'Number of reviews with a four star rating' })),
    '5': t.Optional(t.Number({ description: 'Number of reviews with a five star rating' })),
  },
  {
    description:
      '**dictionary** of rating (stars) to number of reviews with each rating for *this* product"\n\nusers rate products by assigning a star-rating from 1-5; these values show the total number of reviews for each of the star ratings (up to a maximum given in the `reviewCount` field in this response)\n\n- **note**: see response sample for structure\n',
  },
)

export const ReviewObjectSchema = t.Object(
  {
    ownerAvatarURL: t.Optional(
      t.Union([t.String({ description: "**URL** of the reviewer's avatar image" }), t.Null()]),
    ),
    ownerCountry: t.Optional(
      t.Union([
        t.String({ description: '**country** in which the reviewer is located' }),
        t.Null(),
      ]),
    ),
    ownerId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '**unique numeric identifier** of the user that submitted *this* review',
      }),
    ),
    ownerName: t.Optional(
      t.String({ description: '**name** of the user that submitted *this* review' }),
    ),
    productCode: t.Optional(
      t.String({
        description:
          '**product code** of the product that *this* review is about; e.g., `5010SYDNEY`',
      }),
    ),
    productTitle: t.Optional(
      t.String({ description: '**title** of the product that *this* review is about' }),
    ),
    productUrlName: t.Optional(
      t.String({
        description: '**URL-formatted title** of the product that *this* review is about',
      }),
    ),
    publishedDate: t.Optional(
      t.String({ description: '**date** that *this* review was published' }),
    ),
    rating: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '**rating** given by the reviewer' }),
    ),
    review: t.Optional(
      t.String({
        description:
          '**HTML-formatted content** of the review\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
      }),
    ),
    reviewId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '**unique numeric identifier** of *this* review',
      }),
    ),
    sortOrder: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '**sort order** for *this* review' }),
    ),
    sslSupported: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
    submissionDate: t.Optional(
      t.String({ description: '**date** that *this* review was submitted' }),
    ),
    viatorFeedback: t.Optional(t.String({ description: 'ignore (Viator only)' })),
    viatorNotes: t.Optional(t.String({ description: 'ignore (Viator only)' })),
  },
  { description: '**object** containing a single user review' },
)

export const ReviewsSchema = t.Array(ReviewObjectSchema, {
  description:
    '**array** of user review objects\n\nThe number of reviews returned here will either be the number of reviews you are entitled to according to your account configuration; or, if you are not limited in the number of reviews you can receive, will be a maxiumum of 24 reviews. If the value of `reviewCount` in this response exceeds 24, you can use the [/product/reviews](#operation/productReviews) endpoint to retrieve the remainder of the reviews.\n',
})

export const SortOrderSchema = t.UnionEnum(
  ['TOP_SELLERS', 'REVIEW_AVG_RATING_A', 'REVIEW_AVG_RATING_D', 'PRICE_FROM_A', 'PRICE_FROM_D'],
  {
    description:
      "**sort order** in which to return the results that is *one of*:\n\n  - `'TOP_SELLERS'`: the top sellers\n  - `'REVIEW_AVG_RATING_A'`: ascending by average traveler rating (low -&gt; high)\n  - `'REVIEW_AVG_RATING_D'`: descending by average traveler rating (high -&gt; low)\n  - `'PRICE_FROM_A'`: ascending by price (low -&gt; high)\n  - `'PRICE_FROM_D'`: descending by price (high -&gt; low)\n",
    default: undefined,
  },
)

export const SpecialOfferSchema = t.String({
  description:
    '**natural-language description** of any special offers available for *this* product when `specialOfferAvailable` is `true`.\n- empty string if there are no specials available\n- See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.\n',
})

export const TopXSchema = t.String({
  description:
    "**start and end rows** to return in the format {start}-{end}\n- e.g. `'1-10'`, `'11-20'`\n\n**Note**: \n- the maximum number of rows per request is 100; therefore, `'100-400'` will return the same as `'100-200'`\n- if `topX` is not specified, the default is `'1-100'`\n",
})
