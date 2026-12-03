import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  BasicErrorModelSchema,
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.partial(
                          v.object({
                            additionalInfo: v.pipe(
                              v.array(v.string()),
                              v.description(
                                '**array** of HTML-formatted clauses providing additional information about *this* product, such as:\n- when the confirmation will be received (i.e. at time of booking, or within 48 hours of booking etc)\n- accessibility options; such as whether wheelchair access is available\n- particulars about the pick-up location and process\n- **Note**: may contain basic HTML mark-up tags – e.g., br, li, b, u, p, i, ul and ol\n',
                              ),
                            ),
                            admission: v.pipe(
                              v.nullable(v.string()),
                              v.description('ignore (Viator only)'),
                            ),
                            ageBands: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    adult: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        '**indicator**: `true` if *this* age band describes adults (not children)',
                                      ),
                                    ),
                                    ageFrom: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**numeric lower age limit** of the age range defined by *this* age band',
                                      ),
                                    ),
                                    ageTo: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**numeric upper age limit** of the age range included in *this* age band',
                                      ),
                                    ),
                                    bandId: BandIdSchema,
                                    count: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**number** of participants in *this* age band required to book the product',
                                      ),
                                    ),
                                    description: v.pipe(
                                      v.string(),
                                      v.description(
                                        '**natural-language description** (singular) of *this* age band',
                                      ),
                                    ),
                                    pluralDescription: v.pipe(
                                      v.string(),
                                      v.description(
                                        '**natural-language description** (plural) of *this* age band',
                                      ),
                                    ),
                                    sortOrder: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('**sort order** for *this* age band object'),
                                    ),
                                    treatAsAdult: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        '**indicator**: `true` if members of this age band are considered to be adults',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                '**array** of age band objects detailing the age bands available for *this* product\n  \n- **note**: only the age bands listed here can book this product using the [/booking/book](#operation/bookingBook) service\n',
                              ),
                            ),
                            allTravellerNamesRequired: v.pipe(
                              v.boolean(),
                              v.description(
                                '**indicator**: `true` if all traveler names are required.&lt;br /&gt;**Note**: if set to `true`, then all passenger names must be included in the booking request, and all must be unique. Placeholder names cannot be used.',
                              ),
                            ),
                            applePassSupported: v.pipe(
                              v.boolean(),
                              v.description('**indicator**: `true` if Apple Wallet is supported'),
                            ),
                            available: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                            bookingEngineId: BookingEngineIdSchema,
                            bookingQuestions: v.array(
                              v.partial(
                                v.object({
                                  message: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**natural-language instructions** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    ),
                                  ),
                                  questionId: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      '**unique numeric identifier** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    ),
                                  ),
                                  required: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      '**boolean indicator**:\n- `true` if the answer to *this* booking question &lt;u&gt;must&lt;/u&gt; be included in the request object to the b service when booking *this* product\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    ),
                                  ),
                                  sortOrder: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('**sort order** for *this* booking question'),
                                  ),
                                  stringQuestionId: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**unique alphanumeric identifier** for the booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    ),
                                  ),
                                  subTitle: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**natural-language subtitle** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    ),
                                  ),
                                  title: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**natural-language title** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            catIds: v.pipe(
                              v.array(v.pipe(v.number(), v.integer())),
                              v.description(
                                '**list** of unique numeric category identifiers that *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                              ),
                            ),
                            city: v.pipe(
                              v.string(),
                              v.description(
                                '**name** of city or destination that *this* product operates in',
                              ),
                            ),
                            code: v.pipe(
                              v.string(),
                              v.description('**unique alphanumeric identifier** of *this* product'),
                            ),
                            country: v.pipe(
                              v.string(),
                              v.description(
                                '**natural-language name** of the country in which *this* product operates',
                              ),
                            ),
                            currencyCode: v.pipe(
                              v.string(),
                              v.description(
                                "**currency** in which to display *this* product's pricing details",
                              ),
                            ),
                            departurePoint: v.pipe(
                              v.string(),
                              v.description(
                                "**HTML-formatted natural-language description** of *this* product's departure location",
                              ),
                            ),
                            departureTime: v.pipe(
                              v.string(),
                              v.description(
                                "**HTML-formatted natural-language description** of *this* product's departure times\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n",
                              ),
                            ),
                            departureTimeComments: v.pipe(
                              v.string(),
                              v.description(
                                '**HTML-formatted natural-language description** of extra information pertaining to product departure times',
                              ),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description(
                                '**HTML-formatted natural-language description** of *this* product (extended)',
                              ),
                            ),
                            destinationId: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**unique numeric identifier** of the destination in which *this* product is located\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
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
                            exclusions: v.pipe(
                              v.array(v.string()),
                              v.description(
                                '**array** of HTML-formatted natural-language exclusions for *this* product\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
                              ),
                            ),
                            highlights: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description('ignore (Viator only)'),
                            ),
                            hotelPickup: v.pipe(
                              v.boolean(),
                              v.description(
                                "**indicator**: `true` if *this* product offers hotel pick-up; if so, you will need to collect the user's hotel details",
                              ),
                            ),
                            inclusions: v.pipe(
                              v.array(v.string()),
                              v.description(
                                '**array** of HTML-formatted features included in *this* product\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n',
                              ),
                            ),
                            itinerary: v.pipe(
                              v.string(),
                              v.description(
                                '**HTML-formatted description** of the itinerary of *this* tour if available\n- may contain basic HTML tags; e.g., br, li, b, u, p, i, ul and ol\n',
                              ),
                            ),
                            location: v.pipe(
                              v.string(),
                              v.description(
                                "**natural-language description** of *this* product's location\n-  can be a combination of the country and city, or a custom location\n",
                              ),
                            ),
                            mapURL: v.pipe(
                              v.nullable(v.string()),
                              v.description("**URL** of this product's map (usually an image)"),
                            ),
                            maxTravellerCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**maximum number of travelers** allowed per-booking for *this* product',
                              ),
                            ),
                            merchantCancellable: v.pipe(
                              v.boolean(),
                              v.description(
                                'ignore (Viator only)\n\n      \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                              ),
                            ),
                            merchantNetPriceFrom: MerchantNetPriceFromSchema,
                            merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema,
                            merchantTermsAndConditions: v.nullable(
                              v.partial(
                                v.object({
                                  amountRefundable: v.pipe(
                                    v.nullable(v.pipe(v.number(), v.integer())),
                                    v.description(
                                      'Usually shows the total amount refundable if the cancellation is processed now. `null` in /product as no booking has been made.',
                                    ),
                                  ),
                                  cancellationFromTourDate: v.array(
                                    v.partial(
                                      v.object({
                                        dayRangeMax: v.pipe(
                                          v.nullable(v.pipe(v.number(), v.integer())),
                                          v.description(
                                            '**number** of days prior to the tour start date that *this* policy window begins',
                                          ),
                                        ),
                                        dayRangeMin: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description(
                                            '**number** of days prior to the tour start date that *this* policy window ends',
                                          ),
                                        ),
                                        percentageRefundable: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description(
                                            '**percentage** of total price refundable if cancelled within *this* time window',
                                          ),
                                        ),
                                        policyEndTimestamp: v.pipe(
                                          v.nullable(v.pipe(v.number(), v.integer())),
                                          v.description(
                                            'Usually shows the Unix timestamp giving the exact time the policy ends. `null` in /product as no booking has yet been made.',
                                          ),
                                        ),
                                        policyStartTimestamp: v.pipe(
                                          v.nullable(v.pipe(v.number(), v.integer())),
                                          v.description(
                                            'Usually shows the Unix timestamp giving the exact time the policy commences. `null` in /product as no booking has yet been made.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ),
                                  merchantTermsAndConditionsType: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      '**numeric identifier** for the merchant terms and conditions type for *this* product',
                                    ),
                                  ),
                                  termsAndConditions: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**natural-language description** of the terms and conditions for *this* product',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            onRequestPeriod: OnRequestPeriodSchema,
                            onSale: OnSaleSchema,
                            operates: v.pipe(
                              v.string(),
                              v.description(
                                "**HTML-formatted natural-language description** of *this* product's operation frequency",
                              ),
                            ),
                            panoramaCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**number** of panoramic images available for *this* product',
                              ),
                            ),
                            pas: v.pipe(v.object({}), v.description('ignore (Viator only)')),
                            passengerAttributes: v.pipe(
                              v.nullable(
                                v.array(
                                  v.partial(
                                    v.object({
                                      customAttribute_kgs: v.pipe(
                                        v.string(),
                                        v.description('ignore (Viator only)'),
                                      ),
                                      customAttribute_lbs: v.pipe(
                                        v.string(),
                                        v.description('ignore (Viator only)'),
                                      ),
                                      errorMissingMessage: v.pipe(
                                        v.string(),
                                        v.description('ignore (Viator only)'),
                                      ),
                                      errorValidationMessage: v.pipe(
                                        v.string(),
                                        v.description('ignore (Viator only)'),
                                      ),
                                      questionId: v.pipe(
                                        v.string(),
                                        v.description('ignore (Viator only)'),
                                      ),
                                      required: v.pipe(
                                        v.boolean(),
                                        v.description('ignore (Viator only)'),
                                      ),
                                      title: v.pipe(
                                        v.string(),
                                        v.description('ignore (Viator only)'),
                                      ),
                                      validateType: v.pipe(
                                        v.string(),
                                        v.description('ignore (Viator only)'),
                                      ),
                                    }),
                                  ),
                                ),
                              ),
                              v.description('ignore (Viator only)'),
                            ),
                            photoCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**number** of user photos available for *this* product',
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
                                '**URL-formatted name** of the destination in which *this* product is located',
                              ),
                            ),
                            primaryGroupId: v.pipe(
                              v.nullable(v.string()),
                              v.description('ignore (Viator only)'),
                            ),
                            productPhotos: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    caption: v.pipe(
                                      v.string(),
                                      v.description(
                                        '**natural-language caption** for *this* photo',
                                      ),
                                    ),
                                    photoURL: v.pipe(
                                      v.string(),
                                      v.description('**URL** of *this* photo'),
                                    ),
                                    supplier: v.pipe(
                                      v.string(),
                                      v.description(
                                        '**natural-language name** of the supplier of *this* photo',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                '**array** of image objects detailing images available for *this* product',
                              ),
                            ),
                            productUrlName: v.pipe(
                              v.string(),
                              v.description('**URL-formatted name** of *this* product'),
                            ),
                            rating: RatingSchema,
                            ratingCounts: RatingCountsSchema,
                            region: v.pipe(
                              v.string(),
                              v.description(
                                '**natural-language name** of the region in which *this* product operates',
                              ),
                            ),
                            returnDetails: v.pipe(
                              v.string(),
                              v.description(
                                "**HTML-formatted natural-language description** of *this* product's drop-off details (if available)",
                              ),
                            ),
                            reviewCount: ReviewCountSchema,
                            reviews: ReviewsSchema,
                            rrp: RrpSchema,
                            rrpFormatted: RrpFormattedSchema,
                            salesPoints: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'ignore (Viator only)\n\n**Note**: The information that was previously returned in this field is available in the `additionalInfo`, `inclusions` and `description` fields\n',
                              ),
                            ),
                            savingAmount: SavingAmountSchema,
                            savingAmountFormated: SavingAmountFormatedSchema,
                            shortDescription: v.pipe(
                              v.string(),
                              v.description(
                                '**natural-language description** (shortened) of *this* product',
                              ),
                            ),
                            shortTitle: v.pipe(
                              v.string(),
                              v.description(
                                '**natural-language title** (shortened) of *this* product',
                              ),
                            ),
                            specialOffer: SpecialOfferSchema,
                            specialOfferAvailable: SpecialOfferAvailableSchema,
                            specialReservation: v.pipe(
                              v.boolean(),
                              v.description('ignore (Viator only)'),
                            ),
                            specialReservationDetails: v.pipe(
                              v.nullable(v.string()),
                              v.description('ignore (Viator only)'),
                            ),
                            sslSupported: v.pipe(
                              v.boolean(),
                              v.description('ignore (Viator only)'),
                            ),
                            subCatIds: v.pipe(
                              v.array(v.pipe(v.number(), v.integer())),
                              v.description(
                                '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                              ),
                            ),
                            supplierCode: v.pipe(
                              v.string(),
                              v.description(
                                "**unique identification code** of *this* product's supplier",
                              ),
                            ),
                            supplierName: v.pipe(
                              v.string(),
                              v.description("**name** of *this* product's supplier"),
                            ),
                            thumbnailHiResURL: v.pipe(
                              v.string(),
                              v.description(
                                "**URL** of *this* product's high-resolution thumbnail image",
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
                            tourGrades: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    currencyCode: v.pipe(
                                      v.string(),
                                      v.description(
                                        "**currency code** of the currency *this* product's tour grades prices are shown in",
                                      ),
                                    ),
                                    defaultLanguageCode: v.pipe(
                                      v.string(),
                                      v.description(
                                        '**language code** of the standard language for *this* tour grade',
                                      ),
                                    ),
                                    gradeCode: v.pipe(
                                      v.string(),
                                      v.description(
                                        '**unique alphanumeric identifier** of *this* tour grade',
                                      ),
                                    ),
                                    gradeDepartureTime: v.pipe(
                                      v.string(),
                                      v.description(
                                        '**departure time** for *this* tour grade if available',
                                      ),
                                    ),
                                    gradeDescription: v.pipe(
                                      v.string(),
                                      v.description(
                                        '**natural-language description** of *this* tour grade',
                                      ),
                                    ),
                                    gradeTitle: v.pipe(
                                      v.string(),
                                      v.description(
                                        '**natural-language description** of *this* tour grade',
                                      ),
                                    ),
                                    langServices: v.pipe(
                                      v.record(v.string(), v.string()),
                                      v.description(
                                        '**dictionary** of language service codes and their natural-language descriptors',
                                      ),
                                    ),
                                    merchantNetPriceFrom: MerchantNetPriceFromSchema,
                                    merchantNetPriceFromFormatted:
                                      MerchantNetPriceFromFormattedSchema,
                                    priceFrom: v.pipe(
                                      v.number(),
                                      v.description(
                                        '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                      ),
                                    ),
                                    priceFromFormatted: v.pipe(
                                      v.string(),
                                      v.description(
                                        '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                      ),
                                    ),
                                    sortOrder: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('**sort order** of *this* tour grade'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                '**array** of tour grade objects available for *this* product',
                              ),
                            ),
                            tourGradesAvailable: v.pipe(
                              v.boolean(),
                              v.description(
                                '**indicator**: \n- `true`: tour grades are available for this product, meaning you will need to display these tour grades to the user and include a tour grade when booking *this* product\n- `false`: only a default tour grade is available for *this* product\n',
                              ),
                            ),
                            translationLevel: TranslationLevelSchema,
                            userPhotos: v.pipe(
                              v.array(PhotoObjectSchema),
                              v.description('**array** of user photo objects'),
                            ),
                            videoCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'ignore (Viator only) – videos are not available to partners',
                              ),
                            ),
                            videos: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'ignore (Viator only) – videos are not available to partners',
                              ),
                            ),
                            voucherOption: v.pipe(
                              v.string(),
                              v.description(
                                '**specifier** of the type(s) of vouchers that can be used:\n\n  - `VOUCHER_PAPER_ONLY` - *only* printed paper vouchers accepted\n  - `VOUCHER_E` - e-vouchers + printed paper vouchers accepted\n',
                              ),
                            ),
                            voucherRequirements: v.pipe(
                              v.any(),
                              v.description(
                                '**natural-language description** of any requirements pertaining to the use of the voucher',
                              ),
                            ),
                            webURL: WebURLSchema,
                          }),
                        ),
                        v.description('**object** containing product details'),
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
      summary: '/product',
      tags: ['Product services'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          currencyCode: v.string(),
          sortOrder: v.picklist([
            'REVIEW_RATING_A',
            'REVIEW_RATING_D',
            'REVIEW_RATING_SUBMISSION_DATE_D',
          ]),
          voucherOption: v.picklist(['VOUCHER_PAPER_ONLY', 'VOUCHER_E']),
          code: v.string(),
          showUnavailable: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          excludeTourGradeAvailability: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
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
                v.intersect([
                  BasicErrorModelSchema,
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(PhotoObjectSchema),
                        v.description('**array** of photo objects'),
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
      summary: '/product/photos',
      tags: ['Product services'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          topX: v.string(),
          code: v.string(),
          showUnavailable: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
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
                v.intersect([
                  BasicErrorModelSchema,
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(ReviewObjectSchema),
                        v.description('**array** of review objects'),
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
      summary: '/product/reviews',
      tags: ['Product services'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          sortOrder: v.picklist([
            'REVIEW_RATING_A',
            'REVIEW_RATING_D',
            'REVIEW_RATING_SUBMISSION_DATE_D',
          ]),
          topX: v.string(),
          code: v.string(),
          showUnavailable: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
