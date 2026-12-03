import { t, type UnwrapSchema } from 'elysia'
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
} from '../../components/schemas'

export const ProductModel = {
  productQuery: t.Object({
    currencyCode: t.Optional(t.String()),
    sortOrder: t.Optional(
      t.UnionEnum(['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D'], {
        default: undefined,
      }),
    ),
    voucherOption: t.Optional(
      t.UnionEnum(['VOUCHER_PAPER_ONLY', 'VOUCHER_E'], { default: undefined }),
    ),
    code: t.Optional(t.String()),
    showUnavailable: t.Optional(t.Boolean()),
    excludeTourGradeAvailability: t.Optional(t.Boolean()),
  }),
  productHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  productResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Object(
          {
            additionalInfo: t.Optional(
              t.Array(t.String(), {
                description:
                  '**array** of HTML-formatted clauses providing additional information about *this* product, such as:\n- when the confirmation will be received (i.e. at time of booking, or within 48 hours of booking etc)\n- accessibility options; such as whether wheelchair access is available\n- particulars about the pick-up location and process\n- **Note**: may contain basic HTML mark-up tags – e.g., br, li, b, u, p, i, ul and ol\n',
              }),
            ),
            admission: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            ageBands: t.Optional(
              t.Array(
                t.Object({
                  adult: t.Optional(
                    t.Boolean({
                      description:
                        '**indicator**: `true` if *this* age band describes adults (not children)',
                    }),
                  ),
                  ageFrom: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        '**numeric lower age limit** of the age range defined by *this* age band',
                    }),
                  ),
                  ageTo: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        '**numeric upper age limit** of the age range included in *this* age band',
                    }),
                  ),
                  bandId: t.Optional(BandIdSchema),
                  count: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        '**number** of participants in *this* age band required to book the product',
                    }),
                  ),
                  description: t.Optional(
                    t.String({
                      description: '**natural-language description** (singular) of *this* age band',
                    }),
                  ),
                  pluralDescription: t.Optional(
                    t.String({
                      description: '**natural-language description** (plural) of *this* age band',
                    }),
                  ),
                  sortOrder: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: '**sort order** for *this* age band object',
                    }),
                  ),
                  treatAsAdult: t.Optional(
                    t.Boolean({
                      description:
                        '**indicator**: `true` if members of this age band are considered to be adults',
                    }),
                  ),
                }),
                {
                  description:
                    '**array** of age band objects detailing the age bands available for *this* product\n  \n- **note**: only the age bands listed here can book this product using the [/booking/book](#operation/bookingBook) service\n',
                },
              ),
            ),
            allTravellerNamesRequired: t.Optional(
              t.Boolean({
                description:
                  '**indicator**: `true` if all traveler names are required.&lt;br /&gt;**Note**: if set to `true`, then all passenger names must be included in the booking request, and all must be unique. Placeholder names cannot be used.',
              }),
            ),
            applePassSupported: t.Optional(
              t.Boolean({ description: '**indicator**: `true` if Apple Wallet is supported' }),
            ),
            available: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
            bookingEngineId: t.Optional(BookingEngineIdSchema),
            bookingQuestions: t.Optional(
              t.Array(
                t.Object({
                  message: t.Optional(
                    t.String({
                      description:
                        '**natural-language instructions** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                    }),
                  ),
                  questionId: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        '**unique numeric identifier** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                    }),
                  ),
                  required: t.Optional(
                    t.Boolean({
                      description:
                        '**boolean indicator**:\n- `true` if the answer to *this* booking question &lt;u&gt;must&lt;/u&gt; be included in the request object to the b service when booking *this* product\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                    }),
                  ),
                  sortOrder: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: '**sort order** for *this* booking question',
                    }),
                  ),
                  stringQuestionId: t.Optional(
                    t.String({
                      description:
                        '**unique alphanumeric identifier** for the booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                    }),
                  ),
                  subTitle: t.Optional(
                    t.String({
                      description:
                        '**natural-language subtitle** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                    }),
                  ),
                  title: t.Optional(
                    t.String({
                      description:
                        '**natural-language title** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                    }),
                  ),
                }),
              ),
            ),
            catIds: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  '**list** of unique numeric category identifiers that *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              }),
            ),
            city: t.Optional(
              t.String({
                description: '**name** of city or destination that *this* product operates in',
              }),
            ),
            code: t.Optional(
              t.String({ description: '**unique alphanumeric identifier** of *this* product' }),
            ),
            country: t.Optional(
              t.String({
                description:
                  '**natural-language name** of the country in which *this* product operates',
              }),
            ),
            currencyCode: t.Optional(
              t.String({
                description: "**currency** in which to display *this* product's pricing details",
              }),
            ),
            departurePoint: t.Optional(
              t.String({
                description:
                  "**HTML-formatted natural-language description** of *this* product's departure location",
              }),
            ),
            departureTime: t.Optional(
              t.String({
                description:
                  "**HTML-formatted natural-language description** of *this* product's departure times\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n",
              }),
            ),
            departureTimeComments: t.Optional(
              t.String({
                description:
                  '**HTML-formatted natural-language description** of extra information pertaining to product departure times',
              }),
            ),
            description: t.Optional(
              t.String({
                description:
                  '**HTML-formatted natural-language description** of *this* product (extended)',
              }),
            ),
            destinationId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '**unique numeric identifier** of the destination in which *this* product is located\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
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
            exclusions: t.Optional(
              t.Array(t.String(), {
                description:
                  '**array** of HTML-formatted natural-language exclusions for *this* product\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
              }),
            ),
            highlights: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'ignore (Viator only)' }),
                t.Null(),
              ]),
            ),
            hotelPickup: t.Optional(
              t.Boolean({
                description:
                  "**indicator**: `true` if *this* product offers hotel pick-up; if so, you will need to collect the user's hotel details",
              }),
            ),
            inclusions: t.Optional(
              t.Array(t.String(), {
                description:
                  '**array** of HTML-formatted features included in *this* product\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n',
              }),
            ),
            itinerary: t.Optional(
              t.String({
                description:
                  '**HTML-formatted description** of the itinerary of *this* tour if available\n- may contain basic HTML tags; e.g., br, li, b, u, p, i, ul and ol\n',
              }),
            ),
            location: t.Optional(
              t.String({
                description:
                  "**natural-language description** of *this* product's location\n-  can be a combination of the country and city, or a custom location\n",
              }),
            ),
            mapURL: t.Optional(
              t.Union([
                t.String({ description: "**URL** of this product's map (usually an image)" }),
                t.Null(),
              ]),
            ),
            maxTravellerCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '**maximum number of travelers** allowed per-booking for *this* product',
              }),
            ),
            merchantCancellable: t.Optional(
              t.Boolean({
                description:
                  'ignore (Viator only)\n\n      \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
              }),
            ),
            merchantNetPriceFrom: t.Optional(MerchantNetPriceFromSchema),
            merchantNetPriceFromFormatted: t.Optional(MerchantNetPriceFromFormattedSchema),
            merchantTermsAndConditions: t.Optional(
              t.Union([
                t.Object({
                  amountRefundable: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'Usually shows the total amount refundable if the cancellation is processed now. `null` in /product as no booking has been made.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  cancellationFromTourDate: t.Optional(
                    t.Array(
                      t.Object({
                        dayRangeMax: t.Optional(
                          t.Union([
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                '**number** of days prior to the tour start date that *this* policy window begins',
                            }),
                            t.Null(),
                          ]),
                        ),
                        dayRangeMin: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              '**number** of days prior to the tour start date that *this* policy window ends',
                          }),
                        ),
                        percentageRefundable: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              '**percentage** of total price refundable if cancelled within *this* time window',
                          }),
                        ),
                        policyEndTimestamp: t.Optional(
                          t.Union([
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                'Usually shows the Unix timestamp giving the exact time the policy ends. `null` in /product as no booking has yet been made.',
                            }),
                            t.Null(),
                          ]),
                        ),
                        policyStartTimestamp: t.Optional(
                          t.Union([
                            t.Integer({
                              maximum: 9007199254740991,
                              description:
                                'Usually shows the Unix timestamp giving the exact time the policy commences. `null` in /product as no booking has yet been made.',
                            }),
                            t.Null(),
                          ]),
                        ),
                      }),
                    ),
                  ),
                  merchantTermsAndConditionsType: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        '**numeric identifier** for the merchant terms and conditions type for *this* product',
                    }),
                  ),
                  termsAndConditions: t.Optional(
                    t.String({
                      description:
                        '**natural-language description** of the terms and conditions for *this* product',
                    }),
                  ),
                }),
                t.Null(),
              ]),
            ),
            onRequestPeriod: t.Optional(OnRequestPeriodSchema),
            onSale: t.Optional(OnSaleSchema),
            operates: t.Optional(
              t.String({
                description:
                  "**HTML-formatted natural-language description** of *this* product's operation frequency",
              }),
            ),
            panoramaCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**number** of panoramic images available for *this* product',
              }),
            ),
            pas: t.Optional(t.Object({}, { description: 'ignore (Viator only)' })),
            passengerAttributes: t.Optional(
              t.Union([
                t.Array(
                  t.Object({
                    customAttribute_kgs: t.Optional(
                      t.String({ description: 'ignore (Viator only)' }),
                    ),
                    customAttribute_lbs: t.Optional(
                      t.String({ description: 'ignore (Viator only)' }),
                    ),
                    errorMissingMessage: t.Optional(
                      t.String({ description: 'ignore (Viator only)' }),
                    ),
                    errorValidationMessage: t.Optional(
                      t.String({ description: 'ignore (Viator only)' }),
                    ),
                    questionId: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                    required: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
                    title: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                    validateType: t.Optional(t.String({ description: 'ignore (Viator only)' })),
                  }),
                  { description: 'ignore (Viator only)' },
                ),
                t.Null(),
              ]),
            ),
            photoCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**number** of user photos available for *this* product',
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
                description:
                  '**URL-formatted name** of the destination in which *this* product is located',
              }),
            ),
            primaryGroupId: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            productPhotos: t.Optional(
              t.Array(
                t.Object({
                  caption: t.Optional(
                    t.String({ description: '**natural-language caption** for *this* photo' }),
                  ),
                  photoURL: t.Optional(t.String({ description: '**URL** of *this* photo' })),
                  supplier: t.Optional(
                    t.String({
                      description: '**natural-language name** of the supplier of *this* photo',
                    }),
                  ),
                }),
                {
                  description:
                    '**array** of image objects detailing images available for *this* product',
                },
              ),
            ),
            productUrlName: t.Optional(
              t.String({ description: '**URL-formatted name** of *this* product' }),
            ),
            rating: t.Optional(RatingSchema),
            ratingCounts: t.Optional(RatingCountsSchema),
            region: t.Optional(
              t.String({
                description:
                  '**natural-language name** of the region in which *this* product operates',
              }),
            ),
            returnDetails: t.Optional(
              t.String({
                description:
                  "**HTML-formatted natural-language description** of *this* product's drop-off details (if available)",
              }),
            ),
            reviewCount: t.Optional(ReviewCountSchema),
            reviews: t.Optional(ReviewsSchema),
            rrp: t.Optional(RrpSchema),
            rrpFormatted: t.Optional(RrpFormattedSchema),
            salesPoints: t.Optional(
              t.Array(t.String(), {
                description:
                  'ignore (Viator only)\n\n**Note**: The information that was previously returned in this field is available in the `additionalInfo`, `inclusions` and `description` fields\n',
              }),
            ),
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
            specialOffer: t.Optional(SpecialOfferSchema),
            specialOfferAvailable: t.Optional(SpecialOfferAvailableSchema),
            specialReservation: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
            specialReservationDetails: t.Optional(
              t.Union([t.String({ description: 'ignore (Viator only)' }), t.Null()]),
            ),
            sslSupported: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
            subCatIds: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              }),
            ),
            supplierCode: t.Optional(
              t.String({
                description: "**unique identification code** of *this* product's supplier",
              }),
            ),
            supplierName: t.Optional(
              t.String({ description: "**name** of *this* product's supplier" }),
            ),
            thumbnailHiResURL: t.Optional(
              t.String({
                description: "**URL** of *this* product's high-resolution thumbnail image",
              }),
            ),
            thumbnailURL: t.Optional(
              t.String({ description: "**URL** for *this* product's thumbnail image" }),
            ),
            title: t.Optional(
              t.String({ description: '**natural-language title** of *this* product' }),
            ),
            tourGrades: t.Optional(
              t.Array(
                t.Object({
                  currencyCode: t.Optional(
                    t.String({
                      description:
                        "**currency code** of the currency *this* product's tour grades prices are shown in",
                    }),
                  ),
                  defaultLanguageCode: t.Optional(
                    t.String({
                      description:
                        '**language code** of the standard language for *this* tour grade',
                    }),
                  ),
                  gradeCode: t.Optional(
                    t.String({
                      description: '**unique alphanumeric identifier** of *this* tour grade',
                    }),
                  ),
                  gradeDepartureTime: t.Optional(
                    t.String({
                      description: '**departure time** for *this* tour grade if available',
                    }),
                  ),
                  gradeDescription: t.Optional(
                    t.String({
                      description: '**natural-language description** of *this* tour grade',
                    }),
                  ),
                  gradeTitle: t.Optional(
                    t.String({
                      description: '**natural-language description** of *this* tour grade',
                    }),
                  ),
                  langServices: t.Optional(
                    t.Record(t.String(), t.String(), {
                      description:
                        '**dictionary** of language service codes and their natural-language descriptors',
                    }),
                  ),
                  merchantNetPriceFrom: t.Optional(MerchantNetPriceFromSchema),
                  merchantNetPriceFromFormatted: t.Optional(MerchantNetPriceFromFormattedSchema),
                  priceFrom: t.Optional(
                    t.Number({
                      description:
                        '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    }),
                  ),
                  priceFromFormatted: t.Optional(
                    t.String({
                      description:
                        '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    }),
                  ),
                  sortOrder: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: '**sort order** of *this* tour grade',
                    }),
                  ),
                }),
                { description: '**array** of tour grade objects available for *this* product' },
              ),
            ),
            tourGradesAvailable: t.Optional(
              t.Boolean({
                description:
                  '**indicator**: \n- `true`: tour grades are available for this product, meaning you will need to display these tour grades to the user and include a tour grade when booking *this* product\n- `false`: only a default tour grade is available for *this* product\n',
              }),
            ),
            translationLevel: t.Optional(TranslationLevelSchema),
            userPhotos: t.Optional(
              t.Array(PhotoObjectSchema, { description: '**array** of user photo objects' }),
            ),
            videoCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'ignore (Viator only) – videos are not available to partners',
              }),
            ),
            videos: t.Optional(
              t.Union([
                t.String({
                  description: 'ignore (Viator only) – videos are not available to partners',
                }),
                t.Null(),
              ]),
            ),
            voucherOption: t.Optional(
              t.String({
                description:
                  '**specifier** of the type(s) of vouchers that can be used:\n\n  - `VOUCHER_PAPER_ONLY` - *only* printed paper vouchers accepted\n  - `VOUCHER_E` - e-vouchers + printed paper vouchers accepted\n',
              }),
            ),
            voucherRequirements: t.Optional(t.Unknown()),
            webURL: t.Optional(WebURLSchema),
          },
          { description: '**object** containing product details' },
        ),
      ),
    }),
  ]),
  productPhotosQuery: t.Object({
    topX: t.Optional(t.String()),
    code: t.Optional(t.String()),
    showUnavailable: t.Optional(t.Boolean()),
  }),
  productPhotosHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  productPhotosResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(t.Array(PhotoObjectSchema, { description: '**array** of photo objects' })),
    }),
  ]),
  productReviewsQuery: t.Object({
    sortOrder: t.Optional(
      t.UnionEnum(['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D'], {
        default: undefined,
      }),
    ),
    topX: t.Optional(t.String()),
    code: t.Optional(t.String()),
    showUnavailable: t.Optional(t.Boolean()),
  }),
  productReviewsHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  productReviewsResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(t.Array(ReviewObjectSchema, { description: '**array** of review objects' })),
    }),
  ]),
} as const

export type ProductModel = {
  [k in keyof typeof ProductModel]: UnwrapSchema<(typeof ProductModel)[k]>
}
