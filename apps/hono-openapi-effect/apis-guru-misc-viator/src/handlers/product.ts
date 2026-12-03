import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BasicErrorModelSchema
                    const M1 = Schema.Struct({
                      data: Schema.optionalKey(
                        Schema.Struct({
                          additionalInfo: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                '**array** of HTML-formatted clauses providing additional information about *this* product, such as:\n- when the confirmation will be received (i.e. at time of booking, or within 48 hours of booking etc)\n- accessibility options; such as whether wheelchair access is available\n- particulars about the pick-up location and process\n- **Note**: may contain basic HTML mark-up tags – e.g., br, li, b, u, p, i, ul and ol\n',
                            }),
                          ),
                          admission: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'ignore (Viator only)',
                            }),
                          ),
                          ageBands: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                adult: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      '**indicator**: `true` if *this* age band describes adults (not children)',
                                  }),
                                ),
                                ageFrom: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      '**numeric lower age limit** of the age range defined by *this* age band',
                                  }),
                                ),
                                ageTo: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      '**numeric upper age limit** of the age range included in *this* age band',
                                  }),
                                ),
                                bandId: Schema.optionalKey(BandIdSchema),
                                count: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      '**number** of participants in *this* age band required to book the product',
                                  }),
                                ),
                                description: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**natural-language description** (singular) of *this* age band',
                                  }),
                                ),
                                pluralDescription: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**natural-language description** (plural) of *this* age band',
                                  }),
                                ),
                                sortOrder: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: '**sort order** for *this* age band object',
                                  }),
                                ),
                                treatAsAdult: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      '**indicator**: `true` if members of this age band are considered to be adults',
                                  }),
                                ),
                              }),
                            ).annotate({
                              description:
                                '**array** of age band objects detailing the age bands available for *this* product\n  \n- **note**: only the age bands listed here can book this product using the [/booking/book](#operation/bookingBook) service\n',
                            }),
                          ),
                          allTravellerNamesRequired: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '**indicator**: `true` if all traveler names are required.&lt;br /&gt;**Note**: if set to `true`, then all passenger names must be included in the booking request, and all must be unique. Placeholder names cannot be used.',
                            }),
                          ),
                          applePassSupported: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: '**indicator**: `true` if Apple Wallet is supported',
                            }),
                          ),
                          available: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                          ),
                          bookingEngineId: Schema.optionalKey(BookingEngineIdSchema),
                          bookingQuestions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                message: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**natural-language instructions** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                  }),
                                ),
                                questionId: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      '**unique numeric identifier** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                  }),
                                ),
                                required: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      '**boolean indicator**:\n- `true` if the answer to *this* booking question &lt;u&gt;must&lt;/u&gt; be included in the request object to the b service when booking *this* product\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                  }),
                                ),
                                sortOrder: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: '**sort order** for *this* booking question',
                                  }),
                                ),
                                stringQuestionId: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**unique alphanumeric identifier** for the booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                  }),
                                ),
                                subTitle: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**natural-language subtitle** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                  }),
                                ),
                                title: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**natural-language title** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          catIds: Schema.optionalKey(
                            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                              description:
                                '**list** of unique numeric category identifiers that *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                            }),
                          ),
                          city: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**name** of city or destination that *this* product operates in',
                            }),
                          ),
                          code: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '**unique alphanumeric identifier** of *this* product',
                            }),
                          ),
                          country: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**natural-language name** of the country in which *this* product operates',
                            }),
                          ),
                          currencyCode: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**currency** in which to display *this* product's pricing details",
                            }),
                          ),
                          departurePoint: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**HTML-formatted natural-language description** of *this* product's departure location",
                            }),
                          ),
                          departureTime: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**HTML-formatted natural-language description** of *this* product's departure times\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n",
                            }),
                          ),
                          departureTimeComments: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**HTML-formatted natural-language description** of extra information pertaining to product departure times',
                            }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**HTML-formatted natural-language description** of *this* product (extended)',
                            }),
                          ),
                          destinationId: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                '**unique numeric identifier** of the destination in which *this* product is located\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
                            }),
                          ),
                          duration: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**natural-language description** of *this* product's duration",
                            }),
                          ),
                          essential: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'ignore (Viator only)',
                            }),
                          ),
                          exclusions: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                '**array** of HTML-formatted natural-language exclusions for *this* product\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
                            }),
                          ),
                          highlights: Schema.optionalKey(
                            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                              description: 'ignore (Viator only)',
                            }),
                          ),
                          hotelPickup: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                "**indicator**: `true` if *this* product offers hotel pick-up; if so, you will need to collect the user's hotel details",
                            }),
                          ),
                          inclusions: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                '**array** of HTML-formatted features included in *this* product\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n',
                            }),
                          ),
                          itinerary: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**HTML-formatted description** of the itinerary of *this* tour if available\n- may contain basic HTML tags; e.g., br, li, b, u, p, i, ul and ol\n',
                            }),
                          ),
                          location: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**natural-language description** of *this* product's location\n-  can be a combination of the country and city, or a custom location\n",
                            }),
                          ),
                          mapURL: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: "**URL** of this product's map (usually an image)",
                            }),
                          ),
                          maxTravellerCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                '**maximum number of travelers** allowed per-booking for *this* product',
                            }),
                          ),
                          merchantCancellable: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'ignore (Viator only)\n\n      \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                            }),
                          ),
                          merchantNetPriceFrom: Schema.optionalKey(MerchantNetPriceFromSchema),
                          merchantNetPriceFromFormatted: Schema.optionalKey(
                            MerchantNetPriceFromFormattedSchema,
                          ),
                          merchantTermsAndConditions: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                amountRefundable: Schema.optionalKey(
                                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                                    description:
                                      'Usually shows the total amount refundable if the cancellation is processed now. `null` in /product as no booking has been made.',
                                  }),
                                ),
                                cancellationFromTourDate: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      dayRangeMax: Schema.optionalKey(
                                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate(
                                          {
                                            description:
                                              '**number** of days prior to the tour start date that *this* policy window begins',
                                          },
                                        ),
                                      ),
                                      dayRangeMin: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            '**number** of days prior to the tour start date that *this* policy window ends',
                                        }),
                                      ),
                                      percentageRefundable: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            '**percentage** of total price refundable if cancelled within *this* time window',
                                        }),
                                      ),
                                      policyEndTimestamp: Schema.optionalKey(
                                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate(
                                          {
                                            description:
                                              'Usually shows the Unix timestamp giving the exact time the policy ends. `null` in /product as no booking has yet been made.',
                                          },
                                        ),
                                      ),
                                      policyStartTimestamp: Schema.optionalKey(
                                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate(
                                          {
                                            description:
                                              'Usually shows the Unix timestamp giving the exact time the policy commences. `null` in /product as no booking has yet been made.',
                                          },
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                merchantTermsAndConditionsType: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      '**numeric identifier** for the merchant terms and conditions type for *this* product',
                                  }),
                                ),
                                termsAndConditions: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**natural-language description** of the terms and conditions for *this* product',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          onRequestPeriod: Schema.optionalKey(OnRequestPeriodSchema),
                          onSale: Schema.optionalKey(OnSaleSchema),
                          operates: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**HTML-formatted natural-language description** of *this* product's operation frequency",
                            }),
                          ),
                          panoramaCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                '**number** of panoramic images available for *this* product',
                            }),
                          ),
                          pas: Schema.optionalKey(
                            Schema.Struct({}).annotate({ description: 'ignore (Viator only)' }),
                          ),
                          passengerAttributes: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Array(
                                Schema.Struct({
                                  customAttribute_kgs: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'ignore (Viator only)' }),
                                  ),
                                  customAttribute_lbs: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'ignore (Viator only)' }),
                                  ),
                                  errorMissingMessage: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'ignore (Viator only)' }),
                                  ),
                                  errorValidationMessage: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'ignore (Viator only)' }),
                                  ),
                                  questionId: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'ignore (Viator only)' }),
                                  ),
                                  required: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description: 'ignore (Viator only)',
                                    }),
                                  ),
                                  title: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'ignore (Viator only)' }),
                                  ),
                                  validateType: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'ignore (Viator only)' }),
                                  ),
                                }),
                              ),
                            ).annotate({ description: 'ignore (Viator only)' }),
                          ),
                          photoCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '**number** of user photos available for *this* product',
                            }),
                          ),
                          price: Schema.optionalKey(PriceSchema),
                          priceFormatted: Schema.optionalKey(PriceFormattedSchema),
                          primaryDestinationId: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                "**unique numeric identifier** of *this* product's primary destination",
                            }),
                          ),
                          primaryDestinationName: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**natural-language name** of *this* product's primary destination",
                            }),
                          ),
                          primaryDestinationUrlName: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**URL-formatted name** of the destination in which *this* product is located',
                            }),
                          ),
                          primaryGroupId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'ignore (Viator only)',
                            }),
                          ),
                          productPhotos: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                caption: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: '**natural-language caption** for *this* photo',
                                  }),
                                ),
                                photoURL: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: '**URL** of *this* photo',
                                  }),
                                ),
                                supplier: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**natural-language name** of the supplier of *this* photo',
                                  }),
                                ),
                              }),
                            ).annotate({
                              description:
                                '**array** of image objects detailing images available for *this* product',
                            }),
                          ),
                          productUrlName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '**URL-formatted name** of *this* product',
                            }),
                          ),
                          rating: Schema.optionalKey(RatingSchema),
                          ratingCounts: Schema.optionalKey(RatingCountsSchema),
                          region: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**natural-language name** of the region in which *this* product operates',
                            }),
                          ),
                          returnDetails: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**HTML-formatted natural-language description** of *this* product's drop-off details (if available)",
                            }),
                          ),
                          reviewCount: Schema.optionalKey(ReviewCountSchema),
                          reviews: Schema.optionalKey(ReviewsSchema),
                          rrp: Schema.optionalKey(RrpSchema),
                          rrpFormatted: Schema.optionalKey(RrpFormattedSchema),
                          salesPoints: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'ignore (Viator only)\n\n**Note**: The information that was previously returned in this field is available in the `additionalInfo`, `inclusions` and `description` fields\n',
                            }),
                          ),
                          savingAmount: Schema.optionalKey(SavingAmountSchema),
                          savingAmountFormated: Schema.optionalKey(SavingAmountFormatedSchema),
                          shortDescription: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**natural-language description** (shortened) of *this* product',
                            }),
                          ),
                          shortTitle: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**natural-language title** (shortened) of *this* product',
                            }),
                          ),
                          specialOffer: Schema.optionalKey(SpecialOfferSchema),
                          specialOfferAvailable: Schema.optionalKey(SpecialOfferAvailableSchema),
                          specialReservation: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                          ),
                          specialReservationDetails: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'ignore (Viator only)',
                            }),
                          ),
                          sslSupported: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                          ),
                          subCatIds: Schema.optionalKey(
                            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                              description:
                                '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                            }),
                          ),
                          supplierCode: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**unique identification code** of *this* product's supplier",
                            }),
                          ),
                          supplierName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "**name** of *this* product's supplier",
                            }),
                          ),
                          thumbnailHiResURL: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**URL** of *this* product's high-resolution thumbnail image",
                            }),
                          ),
                          thumbnailURL: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "**URL** for *this* product's thumbnail image",
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '**natural-language title** of *this* product',
                            }),
                          ),
                          tourGrades: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                currencyCode: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "**currency code** of the currency *this* product's tour grades prices are shown in",
                                  }),
                                ),
                                defaultLanguageCode: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**language code** of the standard language for *this* tour grade',
                                  }),
                                ),
                                gradeCode: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**unique alphanumeric identifier** of *this* tour grade',
                                  }),
                                ),
                                gradeDepartureTime: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**departure time** for *this* tour grade if available',
                                  }),
                                ),
                                gradeDescription: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**natural-language description** of *this* tour grade',
                                  }),
                                ),
                                gradeTitle: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**natural-language description** of *this* tour grade',
                                  }),
                                ),
                                langServices: Schema.optionalKey(
                                  Schema.Record(Schema.String, Schema.String).annotate({
                                    description:
                                      '**dictionary** of language service codes and their natural-language descriptors',
                                  }),
                                ),
                                merchantNetPriceFrom: Schema.optionalKey(
                                  MerchantNetPriceFromSchema,
                                ),
                                merchantNetPriceFromFormatted: Schema.optionalKey(
                                  MerchantNetPriceFromFormattedSchema,
                                ),
                                priceFrom: Schema.optionalKey(
                                  Schema.Number.annotate({
                                    description:
                                      '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                  }),
                                ),
                                priceFromFormatted: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                  }),
                                ),
                                sortOrder: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: '**sort order** of *this* tour grade',
                                  }),
                                ),
                              }),
                            ).annotate({
                              description:
                                '**array** of tour grade objects available for *this* product',
                            }),
                          ),
                          tourGradesAvailable: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '**indicator**: \n- `true`: tour grades are available for this product, meaning you will need to display these tour grades to the user and include a tour grade when booking *this* product\n- `false`: only a default tour grade is available for *this* product\n',
                            }),
                          ),
                          translationLevel: Schema.optionalKey(TranslationLevelSchema),
                          userPhotos: Schema.optionalKey(
                            Schema.Array(PhotoObjectSchema).annotate({
                              description: '**array** of user photo objects',
                            }),
                          ),
                          videoCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'ignore (Viator only) – videos are not available to partners',
                            }),
                          ),
                          videos: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'ignore (Viator only) – videos are not available to partners',
                            }),
                          ),
                          voucherOption: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**specifier** of the type(s) of vouchers that can be used:\n\n  - `VOUCHER_PAPER_ONLY` - *only* printed paper vouchers accepted\n  - `VOUCHER_E` - e-vouchers + printed paper vouchers accepted\n',
                            }),
                          ),
                          voucherRequirements: Schema.optionalKey(
                            Schema.Unknown.annotate({
                              description:
                                '**natural-language description** of any requirements pertaining to the use of the voucher',
                            }),
                          ),
                          webURL: Schema.optionalKey(WebURLSchema),
                        }).annotate({ description: '**object** containing product details' }),
                      ),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currencyCode: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_RATING_A',
              'REVIEW_RATING_D',
              'REVIEW_RATING_SUBMISSION_DATE_D',
            ]),
          ),
          voucherOption: Schema.optionalKey(Schema.Literals(['VOUCHER_PAPER_ONLY', 'VOUCHER_E'])),
          code: Schema.optionalKey(Schema.String),
          showUnavailable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          excludeTourGradeAvailability: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BasicErrorModelSchema
                    const M1 = Schema.Struct({
                      data: Schema.optionalKey(
                        Schema.Array(PhotoObjectSchema).annotate({
                          description: '**array** of photo objects',
                        }),
                      ),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topX: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          showUnavailable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BasicErrorModelSchema
                    const M1 = Schema.Struct({
                      data: Schema.optionalKey(
                        Schema.Array(ReviewObjectSchema).annotate({
                          description: '**array** of review objects',
                        }),
                      ),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortOrder: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_RATING_A',
              'REVIEW_RATING_D',
              'REVIEW_RATING_SUBMISSION_DATE_D',
            ]),
          ),
          topX: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          showUnavailable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
