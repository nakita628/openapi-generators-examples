import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .object({
                        additionalInfo: z
                          .array(z.string())
                          .meta({
                            description:
                              '**array** of HTML-formatted clauses providing additional information about *this* product, such as:\n- when the confirmation will be received (i.e. at time of booking, or within 48 hours of booking etc)\n- accessibility options; such as whether wheelchair access is available\n- particulars about the pick-up location and process\n- **Note**: may contain basic HTML mark-up tags – e.g., br, li, b, u, p, i, ul and ol\n',
                          })
                          .exactOptional(),
                        admission: z
                          .string()
                          .nullable()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        ageBands: z
                          .array(
                            z.object({
                              adult: z
                                .boolean()
                                .meta({
                                  description:
                                    '**indicator**: `true` if *this* age band describes adults (not children)',
                                })
                                .exactOptional(),
                              ageFrom: z
                                .int()
                                .meta({
                                  description:
                                    '**numeric lower age limit** of the age range defined by *this* age band',
                                })
                                .exactOptional(),
                              ageTo: z
                                .int()
                                .meta({
                                  description:
                                    '**numeric upper age limit** of the age range included in *this* age band',
                                })
                                .exactOptional(),
                              bandId: BandIdSchema.exactOptional(),
                              count: z
                                .int()
                                .meta({
                                  description:
                                    '**number** of participants in *this* age band required to book the product',
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** (singular) of *this* age band',
                                })
                                .exactOptional(),
                              pluralDescription: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** (plural) of *this* age band',
                                })
                                .exactOptional(),
                              sortOrder: z
                                .int()
                                .meta({ description: '**sort order** for *this* age band object' })
                                .exactOptional(),
                              treatAsAdult: z
                                .boolean()
                                .meta({
                                  description:
                                    '**indicator**: `true` if members of this age band are considered to be adults',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              '**array** of age band objects detailing the age bands available for *this* product\n  \n- **note**: only the age bands listed here can book this product using the [/booking/book](#operation/bookingBook) service\n',
                          })
                          .exactOptional(),
                        allTravellerNamesRequired: z
                          .boolean()
                          .meta({
                            description:
                              '**indicator**: `true` if all traveler names are required.&lt;br /&gt;**Note**: if set to `true`, then all passenger names must be included in the booking request, and all must be unique. Placeholder names cannot be used.',
                          })
                          .exactOptional(),
                        applePassSupported: z
                          .boolean()
                          .meta({
                            description: '**indicator**: `true` if Apple Wallet is supported',
                          })
                          .exactOptional(),
                        available: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        bookingEngineId: BookingEngineIdSchema.exactOptional(),
                        bookingQuestions: z
                          .array(
                            z.object({
                              message: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language instructions** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                })
                                .exactOptional(),
                              questionId: z
                                .int()
                                .meta({
                                  description:
                                    '**unique numeric identifier** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                })
                                .exactOptional(),
                              required: z
                                .boolean()
                                .meta({
                                  description:
                                    '**boolean indicator**:\n- `true` if the answer to *this* booking question &lt;u&gt;must&lt;/u&gt; be included in the request object to the b service when booking *this* product\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                })
                                .exactOptional(),
                              sortOrder: z
                                .int()
                                .meta({ description: '**sort order** for *this* booking question' })
                                .exactOptional(),
                              stringQuestionId: z
                                .string()
                                .meta({
                                  description:
                                    '**unique alphanumeric identifier** for the booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                })
                                .exactOptional(),
                              subTitle: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language subtitle** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                })
                                .exactOptional(),
                              title: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language title** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        catIds: z
                          .array(z.int())
                          .meta({
                            description:
                              '**list** of unique numeric category identifiers that *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                          })
                          .exactOptional(),
                        city: z
                          .string()
                          .meta({
                            description:
                              '**name** of city or destination that *this* product operates in',
                          })
                          .exactOptional(),
                        code: z
                          .string()
                          .meta({
                            description: '**unique alphanumeric identifier** of *this* product',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({
                            description:
                              '**natural-language name** of the country in which *this* product operates',
                          })
                          .exactOptional(),
                        currencyCode: z
                          .string()
                          .meta({
                            description:
                              "**currency** in which to display *this* product's pricing details",
                          })
                          .exactOptional(),
                        departurePoint: z
                          .string()
                          .meta({
                            description:
                              "**HTML-formatted natural-language description** of *this* product's departure location",
                          })
                          .exactOptional(),
                        departureTime: z
                          .string()
                          .meta({
                            description:
                              "**HTML-formatted natural-language description** of *this* product's departure times\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n",
                          })
                          .exactOptional(),
                        departureTimeComments: z
                          .string()
                          .meta({
                            description:
                              '**HTML-formatted natural-language description** of extra information pertaining to product departure times',
                          })
                          .exactOptional(),
                        description: z
                          .string()
                          .meta({
                            description:
                              '**HTML-formatted natural-language description** of *this* product (extended)',
                          })
                          .exactOptional(),
                        destinationId: z
                          .int()
                          .meta({
                            description:
                              '**unique numeric identifier** of the destination in which *this* product is located\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
                          })
                          .exactOptional(),
                        duration: z
                          .string()
                          .meta({
                            description:
                              "**natural-language description** of *this* product's duration",
                          })
                          .exactOptional(),
                        essential: z
                          .string()
                          .nullable()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        exclusions: z
                          .array(z.string())
                          .meta({
                            description:
                              '**array** of HTML-formatted natural-language exclusions for *this* product\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
                          })
                          .exactOptional(),
                        highlights: z
                          .int()
                          .nullable()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        hotelPickup: z
                          .boolean()
                          .meta({
                            description:
                              "**indicator**: `true` if *this* product offers hotel pick-up; if so, you will need to collect the user's hotel details",
                          })
                          .exactOptional(),
                        inclusions: z
                          .array(z.string())
                          .meta({
                            description:
                              '**array** of HTML-formatted features included in *this* product\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n',
                          })
                          .exactOptional(),
                        itinerary: z
                          .string()
                          .meta({
                            description:
                              '**HTML-formatted description** of the itinerary of *this* tour if available\n- may contain basic HTML tags; e.g., br, li, b, u, p, i, ul and ol\n',
                          })
                          .exactOptional(),
                        location: z
                          .string()
                          .meta({
                            description:
                              "**natural-language description** of *this* product's location\n-  can be a combination of the country and city, or a custom location\n",
                          })
                          .exactOptional(),
                        mapURL: z
                          .string()
                          .nullable()
                          .meta({ description: "**URL** of this product's map (usually an image)" })
                          .exactOptional(),
                        maxTravellerCount: z
                          .int()
                          .meta({
                            description:
                              '**maximum number of travelers** allowed per-booking for *this* product',
                          })
                          .exactOptional(),
                        merchantCancellable: z
                          .boolean()
                          .meta({
                            description:
                              'ignore (Viator only)\n\n      \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                          })
                          .exactOptional(),
                        merchantNetPriceFrom: MerchantNetPriceFromSchema.exactOptional(),
                        merchantNetPriceFromFormatted:
                          MerchantNetPriceFromFormattedSchema.exactOptional(),
                        merchantTermsAndConditions: z
                          .object({
                            amountRefundable: z
                              .int()
                              .nullable()
                              .meta({
                                description:
                                  'Usually shows the total amount refundable if the cancellation is processed now. `null` in /product as no booking has been made.',
                              })
                              .exactOptional(),
                            cancellationFromTourDate: z
                              .array(
                                z.object({
                                  dayRangeMax: z
                                    .int()
                                    .nullable()
                                    .meta({
                                      description:
                                        '**number** of days prior to the tour start date that *this* policy window begins',
                                    })
                                    .exactOptional(),
                                  dayRangeMin: z
                                    .int()
                                    .meta({
                                      description:
                                        '**number** of days prior to the tour start date that *this* policy window ends',
                                    })
                                    .exactOptional(),
                                  percentageRefundable: z
                                    .int()
                                    .meta({
                                      description:
                                        '**percentage** of total price refundable if cancelled within *this* time window',
                                    })
                                    .exactOptional(),
                                  policyEndTimestamp: z
                                    .int()
                                    .nullable()
                                    .meta({
                                      description:
                                        'Usually shows the Unix timestamp giving the exact time the policy ends. `null` in /product as no booking has yet been made.',
                                    })
                                    .exactOptional(),
                                  policyStartTimestamp: z
                                    .int()
                                    .nullable()
                                    .meta({
                                      description:
                                        'Usually shows the Unix timestamp giving the exact time the policy commences. `null` in /product as no booking has yet been made.',
                                    })
                                    .exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            merchantTermsAndConditionsType: z
                              .int()
                              .meta({
                                description:
                                  '**numeric identifier** for the merchant terms and conditions type for *this* product',
                              })
                              .exactOptional(),
                            termsAndConditions: z
                              .string()
                              .meta({
                                description:
                                  '**natural-language description** of the terms and conditions for *this* product',
                              })
                              .exactOptional(),
                          })
                          .nullable()
                          .exactOptional(),
                        onRequestPeriod: OnRequestPeriodSchema.exactOptional(),
                        onSale: OnSaleSchema.exactOptional(),
                        operates: z
                          .string()
                          .meta({
                            description:
                              "**HTML-formatted natural-language description** of *this* product's operation frequency",
                          })
                          .exactOptional(),
                        panoramaCount: z
                          .int()
                          .meta({
                            description:
                              '**number** of panoramic images available for *this* product',
                          })
                          .exactOptional(),
                        pas: z
                          .object({})
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        passengerAttributes: z
                          .array(
                            z.object({
                              customAttribute_kgs: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              customAttribute_lbs: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              errorMissingMessage: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              errorValidationMessage: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              questionId: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              required: z
                                .boolean()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              title: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                              validateType: z
                                .string()
                                .meta({ description: 'ignore (Viator only)' })
                                .exactOptional(),
                            }),
                          )
                          .nullable()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        photoCount: z
                          .int()
                          .meta({
                            description: '**number** of user photos available for *this* product',
                          })
                          .exactOptional(),
                        price: PriceSchema.exactOptional(),
                        priceFormatted: PriceFormattedSchema.exactOptional(),
                        primaryDestinationId: z
                          .int()
                          .meta({
                            description:
                              "**unique numeric identifier** of *this* product's primary destination",
                          })
                          .exactOptional(),
                        primaryDestinationName: z
                          .string()
                          .meta({
                            description:
                              "**natural-language name** of *this* product's primary destination",
                          })
                          .exactOptional(),
                        primaryDestinationUrlName: z
                          .string()
                          .meta({
                            description:
                              '**URL-formatted name** of the destination in which *this* product is located',
                          })
                          .exactOptional(),
                        primaryGroupId: z
                          .string()
                          .nullable()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        productPhotos: z
                          .array(
                            z.object({
                              caption: z
                                .string()
                                .meta({
                                  description: '**natural-language caption** for *this* photo',
                                })
                                .exactOptional(),
                              photoURL: z
                                .string()
                                .meta({ description: '**URL** of *this* photo' })
                                .exactOptional(),
                              supplier: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language name** of the supplier of *this* photo',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              '**array** of image objects detailing images available for *this* product',
                          })
                          .exactOptional(),
                        productUrlName: z
                          .string()
                          .meta({ description: '**URL-formatted name** of *this* product' })
                          .exactOptional(),
                        rating: RatingSchema.exactOptional(),
                        ratingCounts: RatingCountsSchema.exactOptional(),
                        region: z
                          .string()
                          .meta({
                            description:
                              '**natural-language name** of the region in which *this* product operates',
                          })
                          .exactOptional(),
                        returnDetails: z
                          .string()
                          .meta({
                            description:
                              "**HTML-formatted natural-language description** of *this* product's drop-off details (if available)",
                          })
                          .exactOptional(),
                        reviewCount: ReviewCountSchema.exactOptional(),
                        reviews: ReviewsSchema.exactOptional(),
                        rrp: RrpSchema.exactOptional(),
                        rrpFormatted: RrpFormattedSchema.exactOptional(),
                        salesPoints: z
                          .array(z.string())
                          .meta({
                            description:
                              'ignore (Viator only)\n\n**Note**: The information that was previously returned in this field is available in the `additionalInfo`, `inclusions` and `description` fields\n',
                          })
                          .exactOptional(),
                        savingAmount: SavingAmountSchema.exactOptional(),
                        savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                        shortDescription: z
                          .string()
                          .meta({
                            description:
                              '**natural-language description** (shortened) of *this* product',
                          })
                          .exactOptional(),
                        shortTitle: z
                          .string()
                          .meta({
                            description: '**natural-language title** (shortened) of *this* product',
                          })
                          .exactOptional(),
                        specialOffer: SpecialOfferSchema.exactOptional(),
                        specialOfferAvailable: SpecialOfferAvailableSchema.exactOptional(),
                        specialReservation: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        specialReservationDetails: z
                          .string()
                          .nullable()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        sslSupported: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        subCatIds: z
                          .array(z.int())
                          .meta({
                            description:
                              '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                          })
                          .exactOptional(),
                        supplierCode: z
                          .string()
                          .meta({
                            description:
                              "**unique identification code** of *this* product's supplier",
                          })
                          .exactOptional(),
                        supplierName: z
                          .string()
                          .meta({ description: "**name** of *this* product's supplier" })
                          .exactOptional(),
                        thumbnailHiResURL: z
                          .string()
                          .meta({
                            description:
                              "**URL** of *this* product's high-resolution thumbnail image",
                          })
                          .exactOptional(),
                        thumbnailURL: z
                          .string()
                          .meta({ description: "**URL** for *this* product's thumbnail image" })
                          .exactOptional(),
                        title: z
                          .string()
                          .meta({ description: '**natural-language title** of *this* product' })
                          .exactOptional(),
                        tourGrades: z
                          .array(
                            z.object({
                              currencyCode: z
                                .string()
                                .meta({
                                  description:
                                    "**currency code** of the currency *this* product's tour grades prices are shown in",
                                })
                                .exactOptional(),
                              defaultLanguageCode: z
                                .string()
                                .meta({
                                  description:
                                    '**language code** of the standard language for *this* tour grade',
                                })
                                .exactOptional(),
                              gradeCode: z
                                .string()
                                .meta({
                                  description:
                                    '**unique alphanumeric identifier** of *this* tour grade',
                                })
                                .exactOptional(),
                              gradeDepartureTime: z
                                .string()
                                .meta({
                                  description:
                                    '**departure time** for *this* tour grade if available',
                                })
                                .exactOptional(),
                              gradeDescription: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of *this* tour grade',
                                })
                                .exactOptional(),
                              gradeTitle: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language description** of *this* tour grade',
                                })
                                .exactOptional(),
                              langServices: z
                                .record(z.string(), z.string())
                                .meta({
                                  description:
                                    '**dictionary** of language service codes and their natural-language descriptors',
                                })
                                .exactOptional(),
                              merchantNetPriceFrom: MerchantNetPriceFromSchema.exactOptional(),
                              merchantNetPriceFromFormatted:
                                MerchantNetPriceFromFormattedSchema.exactOptional(),
                              priceFrom: z
                                .number()
                                .meta({
                                  description:
                                    '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              priceFromFormatted: z
                                .string()
                                .meta({
                                  description:
                                    '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                })
                                .exactOptional(),
                              sortOrder: z
                                .int()
                                .meta({ description: '**sort order** of *this* tour grade' })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              '**array** of tour grade objects available for *this* product',
                          })
                          .exactOptional(),
                        tourGradesAvailable: z
                          .boolean()
                          .meta({
                            description:
                              '**indicator**: \n- `true`: tour grades are available for this product, meaning you will need to display these tour grades to the user and include a tour grade when booking *this* product\n- `false`: only a default tour grade is available for *this* product\n',
                          })
                          .exactOptional(),
                        translationLevel: TranslationLevelSchema.exactOptional(),
                        userPhotos: z
                          .array(PhotoObjectSchema)
                          .meta({ description: '**array** of user photo objects' })
                          .exactOptional(),
                        videoCount: z
                          .int()
                          .meta({
                            description:
                              'ignore (Viator only) – videos are not available to partners',
                          })
                          .exactOptional(),
                        videos: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'ignore (Viator only) – videos are not available to partners',
                          })
                          .exactOptional(),
                        voucherOption: z
                          .string()
                          .meta({
                            description:
                              '**specifier** of the type(s) of vouchers that can be used:\n\n  - `VOUCHER_PAPER_ONLY` - *only* printed paper vouchers accepted\n  - `VOUCHER_E` - e-vouchers + printed paper vouchers accepted\n',
                          })
                          .exactOptional(),
                        voucherRequirements: z
                          .any()
                          .meta({
                            description:
                              '**natural-language description** of any requirements pertaining to the use of the voucher',
                          })
                          .exactOptional(),
                        webURL: WebURLSchema.exactOptional(),
                      })
                      .meta({ description: '**object** containing product details' })
                      .exactOptional(),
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
      z.object({
        currencyCode: z.string().exactOptional(),
        sortOrder: z
          .enum(['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D'])
          .exactOptional(),
        voucherOption: z.enum(['VOUCHER_PAPER_ONLY', 'VOUCHER_E']).exactOptional(),
        code: z.string().exactOptional(),
        showUnavailable: z.stringbool().exactOptional(),
        excludeTourGradeAvailability: z.stringbool().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .array(PhotoObjectSchema)
                      .meta({ description: '**array** of photo objects' })
                      .exactOptional(),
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
      z.object({
        topX: z.string().exactOptional(),
        code: z.string().exactOptional(),
        showUnavailable: z.stringbool().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .array(ReviewObjectSchema)
                      .meta({ description: '**array** of review objects' })
                      .exactOptional(),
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
      z.object({
        sortOrder: z
          .enum(['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D'])
          .exactOptional(),
        topX: z.string().exactOptional(),
        code: z.string().exactOptional(),
        showUnavailable: z.stringbool().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
