import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Object(
                          {
                            additionalInfo: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  '**array** of HTML-formatted clauses providing additional information about *this* product, such as:\n- when the confirmation will be received (i.e. at time of booking, or within 48 hours of booking etc)\n- accessibility options; such as whether wheelchair access is available\n- particulars about the pick-up location and process\n- **Note**: may contain basic HTML mark-up tags – e.g., br, li, b, u, p, i, ul and ol\n',
                              }),
                            ),
                            admission: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            ageBands: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  adult: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        '**indicator**: `true` if *this* age band describes adults (not children)',
                                    }),
                                  ),
                                  ageFrom: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**numeric lower age limit** of the age range defined by *this* age band',
                                    }),
                                  ),
                                  ageTo: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**numeric upper age limit** of the age range included in *this* age band',
                                    }),
                                  ),
                                  bandId: Type.Optional(BandIdSchema),
                                  count: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**number** of participants in *this* age band required to book the product',
                                    }),
                                  ),
                                  description: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language description** (singular) of *this* age band',
                                    }),
                                  ),
                                  pluralDescription: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language description** (plural) of *this* age band',
                                    }),
                                  ),
                                  sortOrder: Type.Optional(
                                    Type.Integer({
                                      description: '**sort order** for *this* age band object',
                                    }),
                                  ),
                                  treatAsAdult: Type.Optional(
                                    Type.Boolean({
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
                            allTravellerNamesRequired: Type.Optional(
                              Type.Boolean({
                                description:
                                  '**indicator**: `true` if all traveler names are required.&lt;br /&gt;**Note**: if set to `true`, then all passenger names must be included in the booking request, and all must be unique. Placeholder names cannot be used.',
                              }),
                            ),
                            applePassSupported: Type.Optional(
                              Type.Boolean({
                                description: '**indicator**: `true` if Apple Wallet is supported',
                              }),
                            ),
                            available: Type.Optional(
                              Type.Boolean({ description: 'ignore (Viator only)' }),
                            ),
                            bookingEngineId: Type.Optional(BookingEngineIdSchema),
                            bookingQuestions: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  message: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language instructions** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    }),
                                  ),
                                  questionId: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**unique numeric identifier** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    }),
                                  ),
                                  required: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        '**boolean indicator**:\n- `true` if the answer to *this* booking question &lt;u&gt;must&lt;/u&gt; be included in the request object to the b service when booking *this* product\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    }),
                                  ),
                                  sortOrder: Type.Optional(
                                    Type.Integer({
                                      description: '**sort order** for *this* booking question',
                                    }),
                                  ),
                                  stringQuestionId: Type.Optional(
                                    Type.String({
                                      description:
                                        '**unique alphanumeric identifier** for the booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    }),
                                  ),
                                  subTitle: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language subtitle** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    }),
                                  ),
                                  title: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language title** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                            catIds: Type.Optional(
                              Type.Array(Type.Integer(), {
                                description:
                                  '**list** of unique numeric category identifiers that *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                              }),
                            ),
                            city: Type.Optional(
                              Type.String({
                                description:
                                  '**name** of city or destination that *this* product operates in',
                              }),
                            ),
                            code: Type.Optional(
                              Type.String({
                                description: '**unique alphanumeric identifier** of *this* product',
                              }),
                            ),
                            country: Type.Optional(
                              Type.String({
                                description:
                                  '**natural-language name** of the country in which *this* product operates',
                              }),
                            ),
                            currencyCode: Type.Optional(
                              Type.String({
                                description:
                                  "**currency** in which to display *this* product's pricing details",
                              }),
                            ),
                            departurePoint: Type.Optional(
                              Type.String({
                                description:
                                  "**HTML-formatted natural-language description** of *this* product's departure location",
                              }),
                            ),
                            departureTime: Type.Optional(
                              Type.String({
                                description:
                                  "**HTML-formatted natural-language description** of *this* product's departure times\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n",
                              }),
                            ),
                            departureTimeComments: Type.Optional(
                              Type.String({
                                description:
                                  '**HTML-formatted natural-language description** of extra information pertaining to product departure times',
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description:
                                  '**HTML-formatted natural-language description** of *this* product (extended)',
                              }),
                            ),
                            destinationId: Type.Optional(
                              Type.Integer({
                                description:
                                  '**unique numeric identifier** of the destination in which *this* product is located\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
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
                            exclusions: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  '**array** of HTML-formatted natural-language exclusions for *this* product\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
                              }),
                            ),
                            highlights: Type.Optional(
                              Type.Union([
                                Type.Integer({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            hotelPickup: Type.Optional(
                              Type.Boolean({
                                description:
                                  "**indicator**: `true` if *this* product offers hotel pick-up; if so, you will need to collect the user's hotel details",
                              }),
                            ),
                            inclusions: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  '**array** of HTML-formatted features included in *this* product\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n',
                              }),
                            ),
                            itinerary: Type.Optional(
                              Type.String({
                                description:
                                  '**HTML-formatted description** of the itinerary of *this* tour if available\n- may contain basic HTML tags; e.g., br, li, b, u, p, i, ul and ol\n',
                              }),
                            ),
                            location: Type.Optional(
                              Type.String({
                                description:
                                  "**natural-language description** of *this* product's location\n-  can be a combination of the country and city, or a custom location\n",
                              }),
                            ),
                            mapURL: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: "**URL** of this product's map (usually an image)",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            maxTravellerCount: Type.Optional(
                              Type.Integer({
                                description:
                                  '**maximum number of travelers** allowed per-booking for *this* product',
                              }),
                            ),
                            merchantCancellable: Type.Optional(
                              Type.Boolean({
                                description:
                                  'ignore (Viator only)\n\n      \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                              }),
                            ),
                            merchantNetPriceFrom: Type.Optional(MerchantNetPriceFromSchema),
                            merchantNetPriceFromFormatted: Type.Optional(
                              MerchantNetPriceFromFormattedSchema,
                            ),
                            merchantTermsAndConditions: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  amountRefundable: Type.Optional(
                                    Type.Union([
                                      Type.Integer({
                                        description:
                                          'Usually shows the total amount refundable if the cancellation is processed now. `null` in /product as no booking has been made.',
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  cancellationFromTourDate: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        dayRangeMax: Type.Optional(
                                          Type.Union([
                                            Type.Integer({
                                              description:
                                                '**number** of days prior to the tour start date that *this* policy window begins',
                                            }),
                                            Type.Null(),
                                          ]),
                                        ),
                                        dayRangeMin: Type.Optional(
                                          Type.Integer({
                                            description:
                                              '**number** of days prior to the tour start date that *this* policy window ends',
                                          }),
                                        ),
                                        percentageRefundable: Type.Optional(
                                          Type.Integer({
                                            description:
                                              '**percentage** of total price refundable if cancelled within *this* time window',
                                          }),
                                        ),
                                        policyEndTimestamp: Type.Optional(
                                          Type.Union([
                                            Type.Integer({
                                              description:
                                                'Usually shows the Unix timestamp giving the exact time the policy ends. `null` in /product as no booking has yet been made.',
                                            }),
                                            Type.Null(),
                                          ]),
                                        ),
                                        policyStartTimestamp: Type.Optional(
                                          Type.Union([
                                            Type.Integer({
                                              description:
                                                'Usually shows the Unix timestamp giving the exact time the policy commences. `null` in /product as no booking has yet been made.',
                                            }),
                                            Type.Null(),
                                          ]),
                                        ),
                                      }),
                                    ),
                                  ),
                                  merchantTermsAndConditionsType: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**numeric identifier** for the merchant terms and conditions type for *this* product',
                                    }),
                                  ),
                                  termsAndConditions: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language description** of the terms and conditions for *this* product',
                                    }),
                                  ),
                                }),
                                Type.Null(),
                              ]),
                            ),
                            onRequestPeriod: Type.Optional(OnRequestPeriodSchema),
                            onSale: Type.Optional(OnSaleSchema),
                            operates: Type.Optional(
                              Type.String({
                                description:
                                  "**HTML-formatted natural-language description** of *this* product's operation frequency",
                              }),
                            ),
                            panoramaCount: Type.Optional(
                              Type.Integer({
                                description:
                                  '**number** of panoramic images available for *this* product',
                              }),
                            ),
                            pas: Type.Optional(
                              Type.Object({}, { description: 'ignore (Viator only)' }),
                            ),
                            passengerAttributes: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Object({
                                    customAttribute_kgs: Type.Optional(
                                      Type.String({ description: 'ignore (Viator only)' }),
                                    ),
                                    customAttribute_lbs: Type.Optional(
                                      Type.String({ description: 'ignore (Viator only)' }),
                                    ),
                                    errorMissingMessage: Type.Optional(
                                      Type.String({ description: 'ignore (Viator only)' }),
                                    ),
                                    errorValidationMessage: Type.Optional(
                                      Type.String({ description: 'ignore (Viator only)' }),
                                    ),
                                    questionId: Type.Optional(
                                      Type.String({ description: 'ignore (Viator only)' }),
                                    ),
                                    required: Type.Optional(
                                      Type.Boolean({ description: 'ignore (Viator only)' }),
                                    ),
                                    title: Type.Optional(
                                      Type.String({ description: 'ignore (Viator only)' }),
                                    ),
                                    validateType: Type.Optional(
                                      Type.String({ description: 'ignore (Viator only)' }),
                                    ),
                                  }),
                                  { description: 'ignore (Viator only)' },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            photoCount: Type.Optional(
                              Type.Integer({
                                description:
                                  '**number** of user photos available for *this* product',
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
                                  '**URL-formatted name** of the destination in which *this* product is located',
                              }),
                            ),
                            primaryGroupId: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'ignore (Viator only)' }),
                                Type.Null(),
                              ]),
                            ),
                            productPhotos: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  caption: Type.Optional(
                                    Type.String({
                                      description: '**natural-language caption** for *this* photo',
                                    }),
                                  ),
                                  photoURL: Type.Optional(
                                    Type.String({ description: '**URL** of *this* photo' }),
                                  ),
                                  supplier: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language name** of the supplier of *this* photo',
                                    }),
                                  ),
                                }),
                                {
                                  description:
                                    '**array** of image objects detailing images available for *this* product',
                                },
                              ),
                            ),
                            productUrlName: Type.Optional(
                              Type.String({
                                description: '**URL-formatted name** of *this* product',
                              }),
                            ),
                            rating: Type.Optional(RatingSchema),
                            ratingCounts: Type.Optional(RatingCountsSchema),
                            region: Type.Optional(
                              Type.String({
                                description:
                                  '**natural-language name** of the region in which *this* product operates',
                              }),
                            ),
                            returnDetails: Type.Optional(
                              Type.String({
                                description:
                                  "**HTML-formatted natural-language description** of *this* product's drop-off details (if available)",
                              }),
                            ),
                            reviewCount: Type.Optional(ReviewCountSchema),
                            reviews: Type.Optional(ReviewsSchema),
                            rrp: Type.Optional(RrpSchema),
                            rrpFormatted: Type.Optional(RrpFormattedSchema),
                            salesPoints: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  'ignore (Viator only)\n\n**Note**: The information that was previously returned in this field is available in the `additionalInfo`, `inclusions` and `description` fields\n',
                              }),
                            ),
                            savingAmount: Type.Optional(SavingAmountSchema),
                            savingAmountFormated: Type.Optional(SavingAmountFormatedSchema),
                            shortDescription: Type.Optional(
                              Type.String({
                                description:
                                  '**natural-language description** (shortened) of *this* product',
                              }),
                            ),
                            shortTitle: Type.Optional(
                              Type.String({
                                description:
                                  '**natural-language title** (shortened) of *this* product',
                              }),
                            ),
                            specialOffer: Type.Optional(SpecialOfferSchema),
                            specialOfferAvailable: Type.Optional(SpecialOfferAvailableSchema),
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
                              Type.Boolean({ description: 'ignore (Viator only)' }),
                            ),
                            subCatIds: Type.Optional(
                              Type.Array(Type.Integer(), {
                                description:
                                  '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                              }),
                            ),
                            supplierCode: Type.Optional(
                              Type.String({
                                description:
                                  "**unique identification code** of *this* product's supplier",
                              }),
                            ),
                            supplierName: Type.Optional(
                              Type.String({ description: "**name** of *this* product's supplier" }),
                            ),
                            thumbnailHiResURL: Type.Optional(
                              Type.String({
                                description:
                                  "**URL** of *this* product's high-resolution thumbnail image",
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
                            tourGrades: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  currencyCode: Type.Optional(
                                    Type.String({
                                      description:
                                        "**currency code** of the currency *this* product's tour grades prices are shown in",
                                    }),
                                  ),
                                  defaultLanguageCode: Type.Optional(
                                    Type.String({
                                      description:
                                        '**language code** of the standard language for *this* tour grade',
                                    }),
                                  ),
                                  gradeCode: Type.Optional(
                                    Type.String({
                                      description:
                                        '**unique alphanumeric identifier** of *this* tour grade',
                                    }),
                                  ),
                                  gradeDepartureTime: Type.Optional(
                                    Type.String({
                                      description:
                                        '**departure time** for *this* tour grade if available',
                                    }),
                                  ),
                                  gradeDescription: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language description** of *this* tour grade',
                                    }),
                                  ),
                                  gradeTitle: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language description** of *this* tour grade',
                                    }),
                                  ),
                                  langServices: Type.Optional(
                                    Type.Record(Type.String(), Type.String(), {
                                      description:
                                        '**dictionary** of language service codes and their natural-language descriptors',
                                    }),
                                  ),
                                  merchantNetPriceFrom: Type.Optional(MerchantNetPriceFromSchema),
                                  merchantNetPriceFromFormatted: Type.Optional(
                                    MerchantNetPriceFromFormattedSchema,
                                  ),
                                  priceFrom: Type.Optional(
                                    Type.Number({
                                      description:
                                        '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    }),
                                  ),
                                  priceFromFormatted: Type.Optional(
                                    Type.String({
                                      description:
                                        '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    }),
                                  ),
                                  sortOrder: Type.Optional(
                                    Type.Integer({
                                      description: '**sort order** of *this* tour grade',
                                    }),
                                  ),
                                }),
                                {
                                  description:
                                    '**array** of tour grade objects available for *this* product',
                                },
                              ),
                            ),
                            tourGradesAvailable: Type.Optional(
                              Type.Boolean({
                                description:
                                  '**indicator**: \n- `true`: tour grades are available for this product, meaning you will need to display these tour grades to the user and include a tour grade when booking *this* product\n- `false`: only a default tour grade is available for *this* product\n',
                              }),
                            ),
                            translationLevel: Type.Optional(TranslationLevelSchema),
                            userPhotos: Type.Optional(
                              Type.Array(PhotoObjectSchema, {
                                description: '**array** of user photo objects',
                              }),
                            ),
                            videoCount: Type.Optional(
                              Type.Integer({
                                description:
                                  'ignore (Viator only) – videos are not available to partners',
                              }),
                            ),
                            videos: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    'ignore (Viator only) – videos are not available to partners',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            voucherOption: Type.Optional(
                              Type.String({
                                description:
                                  '**specifier** of the type(s) of vouchers that can be used:\n\n  - `VOUCHER_PAPER_ONLY` - *only* printed paper vouchers accepted\n  - `VOUCHER_E` - e-vouchers + printed paper vouchers accepted\n',
                              }),
                            ),
                            voucherRequirements: Type.Optional(
                              Type.Any({
                                description:
                                  '**natural-language description** of any requirements pertaining to the use of the voucher',
                              }),
                            ),
                            webURL: Type.Optional(WebURLSchema),
                          },
                          { description: '**object** containing product details' },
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
      summary: '/product',
      tags: ['Product services'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          currencyCode: Type.Optional(Type.String()),
          sortOrder: Type.Optional(
            Type.Union([
              Type.Literal('REVIEW_RATING_A'),
              Type.Literal('REVIEW_RATING_D'),
              Type.Literal('REVIEW_RATING_SUBMISSION_DATE_D'),
            ]),
          ),
          voucherOption: Type.Optional(
            Type.Union([Type.Literal('VOUCHER_PAPER_ONLY'), Type.Literal('VOUCHER_E')]),
          ),
          code: Type.Optional(Type.String()),
          showUnavailable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          excludeTourGradeAvailability: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(PhotoObjectSchema, {
                          description: '**array** of photo objects',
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
      summary: '/product/photos',
      tags: ['Product services'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          topX: Type.Optional(Type.String()),
          code: Type.Optional(Type.String()),
          showUnavailable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(ReviewObjectSchema, {
                          description: '**array** of review objects',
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
      summary: '/product/reviews',
      tags: ['Product services'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sortOrder: Type.Optional(
            Type.Union([
              Type.Literal('REVIEW_RATING_A'),
              Type.Literal('REVIEW_RATING_D'),
              Type.Literal('REVIEW_RATING_SUBMISSION_DATE_D'),
            ]),
          ),
          topX: Type.Optional(Type.String()),
          code: Type.Optional(Type.String()),
          showUnavailable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
