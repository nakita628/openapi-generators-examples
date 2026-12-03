import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BandIdSchema,
  BasicErrorModelSchema,
  BookingEngineIdSchema,
  MerchantNetPriceFromSchema,
  MerchantNetPriceFromFormattedSchema,
  OnRequestPeriodSchema,
  OnSaleSchema,
  PhotoObjectSchema,
  PriceSchema,
  PriceFormattedSchema,
  RatingSchema,
  RatingCountsSchema,
  ReviewCountSchema,
  ReviewObjectSchema,
  ReviewsSchema,
  RrpSchema,
  RrpFormattedSchema,
  SavingAmountSchema,
  SavingAmountFormatedSchema,
  SpecialOfferSchema,
  SpecialOfferAvailableSchema,
  TranslationLevelSchema,
  WebURLSchema,
} from '../components'

export const productHandler = new Hono()
  .get(
    '/product',
    describeRoute({
      description:
        'Get product information\nThis service provides all product details required for a product display page, as well as information required for price checks and booking, such as: \n- age bands\n- tour grades\n- language options \n- booking questions\n- hotel pickup flags\n\n**currencyCode (in query):** \n- use this parameter to specify the currency in which product pricing should be displayed\n- the default currency is the currency of your account; or, if you have multi-currency enabled, US dollars\n- "multi-currency" allows pricing and booking in various currencies - please speak to the business development team if you\'d like this enabled\n- **Note**: you will be billed in the currency in which the booking was made\n\n**Product photos**\n\n&lt;mark&gt;**&lt;u&gt;Update 13 Feb 2020&lt;/u&gt;**: All supplier-provided photos for the selected product are now available in the `productPhotos` array in this endpoint\'s response. Previously, only two supplier-provided photos were available – one in the `productPhotos` array and one in `thumbnailHiResURL`. &lt;/mark&gt;\n\n**Videos**\n\n- Videos are no longer provided via this API\n',
      operationId: 'product',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '1': { $ref: '#/components/examples/product-example-1' },
                '2': { $ref: '#/components/examples/product-example-2' },
              },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type({
                      'additionalInfo?': type('string[]').describe(
                        '**array** of HTML-formatted clauses providing additional information about *this* product, such as:\n- when the confirmation will be received (i.e. at time of booking, or within 48 hours of booking etc)\n- accessibility options; such as whether wheelchair access is available\n- particulars about the pick-up location and process\n- **Note**: may contain basic HTML mark-up tags – e.g., br, li, b, u, p, i, ul and ol\n',
                      ),
                      'admission?': type('string | null').describe('ignore (Viator only)'),
                      'ageBands?': type(
                        type({
                          'adult?': type('boolean').describe(
                            '**indicator**: `true` if *this* age band describes adults (not children)',
                          ),
                          'ageFrom?': type('number.integer').describe(
                            '**numeric lower age limit** of the age range defined by *this* age band',
                          ),
                          'ageTo?': type('number.integer').describe(
                            '**numeric upper age limit** of the age range included in *this* age band',
                          ),
                          'bandId?': BandIdSchema,
                          'count?': type('number.integer').describe(
                            '**number** of participants in *this* age band required to book the product',
                          ),
                          'description?': type('string').describe(
                            '**natural-language description** (singular) of *this* age band',
                          ),
                          'pluralDescription?': type('string').describe(
                            '**natural-language description** (plural) of *this* age band',
                          ),
                          'sortOrder?': type('number.integer').describe(
                            '**sort order** for *this* age band object',
                          ),
                          'treatAsAdult?': type('boolean').describe(
                            '**indicator**: `true` if members of this age band are considered to be adults',
                          ),
                        }),
                      )
                        .array()
                        .describe(
                          '**array** of age band objects detailing the age bands available for *this* product\n  \n- **note**: only the age bands listed here can book this product using the [/booking/book](#operation/bookingBook) service\n',
                        ),
                      'allTravellerNamesRequired?': type('boolean').describe(
                        '**indicator**: `true` if all traveler names are required.&lt;br /&gt;**Note**: if set to `true`, then all passenger names must be included in the booking request, and all must be unique. Placeholder names cannot be used.',
                      ),
                      'applePassSupported?': type('boolean').describe(
                        '**indicator**: `true` if Apple Wallet is supported',
                      ),
                      'available?': type('boolean').describe('ignore (Viator only)'),
                      'bookingEngineId?': BookingEngineIdSchema,
                      'bookingQuestions?': type(
                        type({
                          'message?': type('string').describe(
                            '**natural-language instructions** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                          'questionId?': type('number.integer').describe(
                            '**unique numeric identifier** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                          'required?': type('boolean').describe(
                            '**boolean indicator**:\n- `true` if the answer to *this* booking question &lt;u&gt;must&lt;/u&gt; be included in the request object to the b service when booking *this* product\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                          'sortOrder?': type('number.integer').describe(
                            '**sort order** for *this* booking question',
                          ),
                          'stringQuestionId?': type('string').describe(
                            '**unique alphanumeric identifier** for the booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                          'subTitle?': type('string').describe(
                            '**natural-language subtitle** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                          'title?': type('string').describe(
                            '**natural-language title** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                        }),
                      ).array(),
                      'catIds?': type('number.integer[]').describe(
                        '**list** of unique numeric category identifiers that *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                      ),
                      'city?': type('string').describe(
                        '**name** of city or destination that *this* product operates in',
                      ),
                      'code?': type('string').describe(
                        '**unique alphanumeric identifier** of *this* product',
                      ),
                      'country?': type('string').describe(
                        '**natural-language name** of the country in which *this* product operates',
                      ),
                      'currencyCode?': type('string').describe(
                        "**currency** in which to display *this* product's pricing details",
                      ),
                      'departurePoint?': type('string').describe(
                        "**HTML-formatted natural-language description** of *this* product's departure location",
                      ),
                      'departureTime?': type('string').describe(
                        "**HTML-formatted natural-language description** of *this* product's departure times\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n",
                      ),
                      'departureTimeComments?': type('string').describe(
                        '**HTML-formatted natural-language description** of extra information pertaining to product departure times',
                      ),
                      'description?': type('string').describe(
                        '**HTML-formatted natural-language description** of *this* product (extended)',
                      ),
                      'destinationId?': type('number.integer').describe(
                        '**unique numeric identifier** of the destination in which *this* product is located\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
                      ),
                      'duration?': type('string').describe(
                        "**natural-language description** of *this* product's duration",
                      ),
                      'essential?': type('string | null').describe('ignore (Viator only)'),
                      'exclusions?': type('string[]').describe(
                        '**array** of HTML-formatted natural-language exclusions for *this* product\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
                      ),
                      'highlights?': type('number.integer | null').describe('ignore (Viator only)'),
                      'hotelPickup?': type('boolean').describe(
                        "**indicator**: `true` if *this* product offers hotel pick-up; if so, you will need to collect the user's hotel details",
                      ),
                      'inclusions?': type('string[]').describe(
                        '**array** of HTML-formatted features included in *this* product\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n',
                      ),
                      'itinerary?': type('string').describe(
                        '**HTML-formatted description** of the itinerary of *this* tour if available\n- may contain basic HTML tags; e.g., br, li, b, u, p, i, ul and ol\n',
                      ),
                      'location?': type('string').describe(
                        "**natural-language description** of *this* product's location\n-  can be a combination of the country and city, or a custom location\n",
                      ),
                      'mapURL?': type('string | null').describe(
                        "**URL** of this product's map (usually an image)",
                      ),
                      'maxTravellerCount?': type('number.integer').describe(
                        '**maximum number of travelers** allowed per-booking for *this* product',
                      ),
                      'merchantCancellable?': type('boolean').describe(
                        'ignore (Viator only)\n\n      \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                      ),
                      'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
                      'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
                      'merchantTermsAndConditions?': type(
                        type({
                          'amountRefundable?': type('number.integer | null').describe(
                            'Usually shows the total amount refundable if the cancellation is processed now. `null` in /product as no booking has been made.',
                          ),
                          'cancellationFromTourDate?': type(
                            type({
                              'dayRangeMax?': type('number.integer | null').describe(
                                '**number** of days prior to the tour start date that *this* policy window begins',
                              ),
                              'dayRangeMin?': type('number.integer').describe(
                                '**number** of days prior to the tour start date that *this* policy window ends',
                              ),
                              'percentageRefundable?': type('number.integer').describe(
                                '**percentage** of total price refundable if cancelled within *this* time window',
                              ),
                              'policyEndTimestamp?': type('number.integer | null').describe(
                                'Usually shows the Unix timestamp giving the exact time the policy ends. `null` in /product as no booking has yet been made.',
                              ),
                              'policyStartTimestamp?': type('number.integer | null').describe(
                                'Usually shows the Unix timestamp giving the exact time the policy commences. `null` in /product as no booking has yet been made.',
                              ),
                            }),
                          ).array(),
                          'merchantTermsAndConditionsType?': type('number.integer').describe(
                            '**numeric identifier** for the merchant terms and conditions type for *this* product',
                          ),
                          'termsAndConditions?': type('string').describe(
                            '**natural-language description** of the terms and conditions for *this* product',
                          ),
                        }),
                      ).or('null'),
                      'onRequestPeriod?': OnRequestPeriodSchema,
                      'onSale?': OnSaleSchema,
                      'operates?': type('string').describe(
                        "**HTML-formatted natural-language description** of *this* product's operation frequency",
                      ),
                      'panoramaCount?': type('number.integer').describe(
                        '**number** of panoramic images available for *this* product',
                      ),
                      'pas?': type({}).describe('ignore (Viator only)'),
                      'passengerAttributes?': type(
                        type(
                          type({
                            'customAttribute_kgs?': type('string').describe('ignore (Viator only)'),
                            'customAttribute_lbs?': type('string').describe('ignore (Viator only)'),
                            'errorMissingMessage?': type('string').describe('ignore (Viator only)'),
                            'errorValidationMessage?':
                              type('string').describe('ignore (Viator only)'),
                            'questionId?': type('string').describe('ignore (Viator only)'),
                            'required?': type('boolean').describe('ignore (Viator only)'),
                            'title?': type('string').describe('ignore (Viator only)'),
                            'validateType?': type('string').describe('ignore (Viator only)'),
                          }),
                        ).array(),
                      )
                        .or('null')
                        .describe('ignore (Viator only)'),
                      'photoCount?': type('number.integer').describe(
                        '**number** of user photos available for *this* product',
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
                        '**URL-formatted name** of the destination in which *this* product is located',
                      ),
                      'primaryGroupId?': type('string | null').describe('ignore (Viator only)'),
                      'productPhotos?': type(
                        type({
                          'caption?': type('string').describe(
                            '**natural-language caption** for *this* photo',
                          ),
                          'photoURL?': type('string').describe('**URL** of *this* photo'),
                          'supplier?': type('string').describe(
                            '**natural-language name** of the supplier of *this* photo',
                          ),
                        }),
                      )
                        .array()
                        .describe(
                          '**array** of image objects detailing images available for *this* product',
                        ),
                      'productUrlName?': type('string').describe(
                        '**URL-formatted name** of *this* product',
                      ),
                      'rating?': RatingSchema,
                      'ratingCounts?': RatingCountsSchema,
                      'region?': type('string').describe(
                        '**natural-language name** of the region in which *this* product operates',
                      ),
                      'returnDetails?': type('string').describe(
                        "**HTML-formatted natural-language description** of *this* product's drop-off details (if available)",
                      ),
                      'reviewCount?': ReviewCountSchema,
                      'reviews?': ReviewsSchema,
                      'rrp?': RrpSchema,
                      'rrpFormatted?': RrpFormattedSchema,
                      'salesPoints?': type('string[]').describe(
                        'ignore (Viator only)\n\n**Note**: The information that was previously returned in this field is available in the `additionalInfo`, `inclusions` and `description` fields\n',
                      ),
                      'savingAmount?': SavingAmountSchema,
                      'savingAmountFormated?': SavingAmountFormatedSchema,
                      'shortDescription?': type('string').describe(
                        '**natural-language description** (shortened) of *this* product',
                      ),
                      'shortTitle?': type('string').describe(
                        '**natural-language title** (shortened) of *this* product',
                      ),
                      'specialOffer?': SpecialOfferSchema,
                      'specialOfferAvailable?': SpecialOfferAvailableSchema,
                      'specialReservation?': type('boolean').describe('ignore (Viator only)'),
                      'specialReservationDetails?':
                        type('string | null').describe('ignore (Viator only)'),
                      'sslSupported?': type('boolean').describe('ignore (Viator only)'),
                      'subCatIds?': type('number.integer[]').describe(
                        '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                      ),
                      'supplierCode?': type('string').describe(
                        "**unique identification code** of *this* product's supplier",
                      ),
                      'supplierName?': type('string').describe(
                        "**name** of *this* product's supplier",
                      ),
                      'thumbnailHiResURL?': type('string').describe(
                        "**URL** of *this* product's high-resolution thumbnail image",
                      ),
                      'thumbnailURL?': type('string').describe(
                        "**URL** for *this* product's thumbnail image",
                      ),
                      'title?': type('string').describe(
                        '**natural-language title** of *this* product',
                      ),
                      'tourGrades?': type(
                        type({
                          'currencyCode?': type('string').describe(
                            "**currency code** of the currency *this* product's tour grades prices are shown in",
                          ),
                          'defaultLanguageCode?': type('string').describe(
                            '**language code** of the standard language for *this* tour grade',
                          ),
                          'gradeCode?': type('string').describe(
                            '**unique alphanumeric identifier** of *this* tour grade',
                          ),
                          'gradeDepartureTime?': type('string').describe(
                            '**departure time** for *this* tour grade if available',
                          ),
                          'gradeDescription?': type('string').describe(
                            '**natural-language description** of *this* tour grade',
                          ),
                          'gradeTitle?': type('string').describe(
                            '**natural-language description** of *this* tour grade',
                          ),
                          'langServices?': type({ '[string]': 'string' }).describe(
                            '**dictionary** of language service codes and their natural-language descriptors',
                          ),
                          'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
                          'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
                          'priceFrom?': type('number').describe(
                            '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'priceFromFormatted?': type('string').describe(
                            '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                          'sortOrder?': type('number.integer').describe(
                            '**sort order** of *this* tour grade',
                          ),
                        }),
                      )
                        .array()
                        .describe('**array** of tour grade objects available for *this* product'),
                      'tourGradesAvailable?': type('boolean').describe(
                        '**indicator**: \n- `true`: tour grades are available for this product, meaning you will need to display these tour grades to the user and include a tour grade when booking *this* product\n- `false`: only a default tour grade is available for *this* product\n',
                      ),
                      'translationLevel?': TranslationLevelSchema,
                      'userPhotos?': type(PhotoObjectSchema)
                        .array()
                        .describe('**array** of user photo objects'),
                      'videoCount?': type('number.integer').describe(
                        'ignore (Viator only) – videos are not available to partners',
                      ),
                      'videos?': type('string | null').describe(
                        'ignore (Viator only) – videos are not available to partners',
                      ),
                      'voucherOption?': type('string').describe(
                        '**specifier** of the type(s) of vouchers that can be used:\n\n  - `VOUCHER_PAPER_ONLY` - *only* printed paper vouchers accepted\n  - `VOUCHER_E` - e-vouchers + printed paper vouchers accepted\n',
                      ),
                      'voucherRequirements?': type('unknown').describe(
                        '**natural-language description** of any requirements pertaining to the use of the voucher',
                      ),
                      'webURL?': WebURLSchema,
                    }).describe('**object** containing product details'),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/product',
      tags: ['Product services'],
    }),
    validator(
      'query',
      type({
        'currencyCode?': 'string',
        'sortOrder?': "'REVIEW_RATING_A' | 'REVIEW_RATING_D' | 'REVIEW_RATING_SUBMISSION_DATE_D'",
        'voucherOption?': "'VOUCHER_PAPER_ONLY' | 'VOUCHER_E'",
        'code?': 'string',
        'showUnavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeTourGradeAvailability?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/photos',
    describeRoute({
      description: 'Get photos of a product submitted by users',
      operationId: 'productPhotos',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/product-photos-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type(PhotoObjectSchema).array().describe('**array** of photo objects'),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/product/photos',
      tags: ['Product services'],
    }),
    validator(
      'query',
      type({
        'topX?': 'string',
        'code?': 'string',
        'showUnavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/reviews',
    describeRoute({
      description:
        'Get user-submitted reviews of a product\n\n**Note**: \n- The number of reviews that you can obtain via this service will depend on whether your account is limited in terms of the number of reviews you are entitled to receive. \n- The number of reviews available through this service is given in the `reviewCount` element in the response from [/product](#operation/product)\n- Please speak to your account manager if you wish to receive more reviews. If your account is not limited, you will be able to receive all available reviews for this product.\n- Only reviews in the language specified in the Accept-Language request header will be returned\n\n**Example:** "Get the first three reviews for product `5010SYDNEY` sorted by rating in ascending order":\n\n```javascript\nhttps://viatorapi.sandbox.viator.com/service/product/reviews?sortOrder=REVIEW_RATING_A&amp;topX=1-3&amp;code=5010SYDNEY&amp;showUnavailable=false\n```\n',
      operationId: 'productReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/product-reviews-example' } },
              schema: resolver(
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type(ReviewObjectSchema)
                      .array()
                      .describe('**array** of review objects'),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/product/reviews',
      tags: ['Product services'],
    }),
    validator(
      'query',
      type({
        'sortOrder?': "'REVIEW_RATING_A' | 'REVIEW_RATING_D' | 'REVIEW_RATING_SUBMISSION_DATE_D'",
        'topX?': 'string',
        'code?': 'string',
        'showUnavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
