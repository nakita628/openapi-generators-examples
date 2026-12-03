import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BasicErrorModelSchema,
  BookingEngineIdSchema,
  CurrencyCodeSchema,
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
  SpecialOfferAvailableSchema,
  TranslationLevelSchema,
  WebURLSchema,
} from '../components'

export const availableHandler = new Hono().post(
  '/available/products',
  describeRoute({
    description:
      'Find products that are available\n\n This endpoint returns available products filtered by product code, date range or number of adult travelers\n\n\n - **Note**: Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n \n',
    operationId: 'availableProducts',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { '1': { $ref: '#/components/examples/available-products-example' } },
            schema: resolver(
              z.intersection(
                BasicErrorModelSchema,
                z.object({
                  data: z
                    .array(
                      z.object({
                        admission: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        available: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        bookingEngineId: BookingEngineIdSchema.exactOptional(),
                        catIds: z
                          .array(z.int())
                          .meta({
                            description:
                              '**list** of unique numeric category identifiers that this product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                          })
                          .exactOptional(),
                        code: z
                          .string()
                          .meta({
                            description: '**unique alphanumeric identifier** of *this* product',
                          })
                          .exactOptional(),
                        currencyCode: CurrencyCodeSchema.exactOptional(),
                        duration: z
                          .string()
                          .meta({
                            description:
                              "**natural-language description** of *this* product's duration",
                          })
                          .exactOptional(),
                        essential: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        merchantCancellable: z
                          .boolean()
                          .meta({
                            description:
                              'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                          })
                          .exactOptional(),
                        merchantNetPriceFrom: MerchantNetPriceFromSchema.exactOptional(),
                        merchantNetPriceFromFormatted:
                          MerchantNetPriceFromFormattedSchema.exactOptional(),
                        onRequestPeriod: OnRequestPeriodSchema.exactOptional(),
                        onSale: OnSaleSchema.exactOptional(),
                        panoramaCount: z
                          .int()
                          .meta({
                            description:
                              '**number** of panoramic images available for *this* product',
                          })
                          .exactOptional(),
                        pas: z
                          .object({
                            incompleteQuote: z
                              .boolean()
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            productCode: z
                              .string()
                              .meta({
                                description: '**unique alphanumeric identifier** of *this* product',
                              })
                              .exactOptional(),
                            removedChildAges: z
                              .array(z.string())
                              .meta({ description: 'ignore (Viator only)' })
                              .exactOptional(),
                            tourGrades: z
                              .record(
                                z.string(),
                                z.object({
                                  availDates: z
                                    .array(
                                      z.object({
                                        dateList: z
                                          .string()
                                          .meta({
                                            description:
                                              '**list of dates** on which *this* tour grade is available formatted according to the example',
                                          })
                                          .exactOptional(),
                                        priceFrom: z
                                          .string()
                                          .meta({
                                            description:
                                              '**lowest sale price** for *this* tour grade formatted according to the example',
                                          })
                                          .exactOptional(),
                                        priceQuote: z
                                          .object({
                                            generalRetailPrice: z
                                              .string()
                                              .meta({
                                                description:
                                                  '**general retail price** of *this* tour grade formatted according to the example',
                                              })
                                              .exactOptional(),
                                            merchantNetPrice: z
                                              .string()
                                              .meta({ description: 'ignore (Viator only)' })
                                              .exactOptional(),
                                            retailPrice: z
                                              .string()
                                              .meta({
                                                description:
                                                  '**retail price** of *this* tour grade formatted according to the example',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description: '**pricing object** for *this* tour grade',
                                          })
                                          .exactOptional(),
                                      }),
                                    )
                                    .meta({
                                      description:
                                        '**array of objects** with availability and pricing information for *this* tour grade',
                                    })
                                    .exactOptional(),
                                  bookingEngine: z
                                    .string()
                                    .meta({
                                      description:
                                        '**booking modality specifier** for *this* tour grade',
                                    })
                                    .exactOptional(),
                                  description: z
                                    .string()
                                    .meta({
                                      description:
                                        '**natural-language description** of *this* tour grade',
                                    })
                                    .exactOptional(),
                                  languageServices: z
                                    .record(z.string(), z.array(z.any()))
                                    .meta({
                                      description:
                                        '**dictionary** of language codes to array of textual language service descriptors available for *this* tour grade',
                                    })
                                    .exactOptional(),
                                  sapi: z
                                    .boolean()
                                    .meta({ description: 'ignore (Viator only)' })
                                    .exactOptional(),
                                  title: z
                                    .string()
                                    .meta({
                                      description:
                                        '**natural-language title** of *this* tour grade',
                                    })
                                    .exactOptional(),
                                  tourGradeCode: z
                                    .string()
                                    .meta({
                                      description:
                                        '**alphanumeric identifier** for *this* tour grade',
                                    })
                                    .exactOptional(),
                                }),
                              )
                              .meta({
                                description:
                                  '**dictionary** of tour grade alphanumeric codes to tour grade objects',
                              })
                              .exactOptional(),
                            travellerMix: z
                              .string()
                              .meta({
                                description:
                                  '**alphanumeric code** indicating the combination of adults and children being enquired about',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
                          })
                          .exactOptional(),
                        photoCount: z
                          .int()
                          .meta({
                            description: '**number** of user photos published for *this* product',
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
                              "**URL-formatted name** of *this* product's primary destination",
                          })
                          .exactOptional(),
                        primaryGroupId: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        productUrlName: z
                          .string()
                          .meta({ description: '**URL-formatted name** of *this* product' })
                          .exactOptional(),
                        rating: RatingSchema.exactOptional(),
                        reviewCount: ReviewCountSchema.exactOptional(),
                        rrp: RrpSchema.exactOptional(),
                        rrpFormatted: RrpFormattedSchema.exactOptional(),
                        savingAmount: SavingAmountSchema.exactOptional(),
                        savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                        shortDescription: z
                          .string()
                          .meta({
                            description:
                              '**natural-language description** (short) of *this* product',
                          })
                          .exactOptional(),
                        shortTitle: z
                          .string()
                          .meta({
                            description: '**natural-language title (shortened)** of *this* product',
                          })
                          .exactOptional(),
                        sortOrder: z
                          .int()
                          .meta({ description: '**sort order** of this result object' })
                          .exactOptional(),
                        specialOfferAvailable: SpecialOfferAvailableSchema.exactOptional(),
                        specialReservation: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        specialReservationDetails: z
                          .string()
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
                              '**list** of unique numeric subcategory identifiers that this product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                          })
                          .exactOptional(),
                        supplierCode: z
                          .string()
                          .meta({
                            description: "**unique identifier** of *this* product's supplier",
                          })
                          .exactOptional(),
                        supplierName: z
                          .string()
                          .meta({
                            description: "**natural-language name** of *this* product's supplier",
                          })
                          .exactOptional(),
                        thumbnailHiResURL: z
                          .string()
                          .meta({
                            description:
                              "**URL** of *this* product's high resolution thumbnail image",
                          })
                          .exactOptional(),
                        thumbnailURL: z
                          .string()
                          .meta({ description: "**URL** of *this* product's thumbnail image" })
                          .exactOptional(),
                        title: z
                          .string()
                          .meta({ description: '**natural-language title** of *this* product' })
                          .exactOptional(),
                        translationLevel: TranslationLevelSchema.exactOptional(),
                        uniqueShortDescription: z
                          .string()
                          .meta({
                            description: '**natural-language description** of *this* product',
                          })
                          .exactOptional(),
                        videoCount: z
                          .int()
                          .meta({
                            description:
                              'ignore (Viator only) – videos are not available to partners\n',
                          })
                          .exactOptional(),
                        webURL: WebURLSchema.exactOptional(),
                      }),
                    )
                    .meta({ description: '**array** of product objects' })
                    .exactOptional(),
                }),
              ),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: '/available/products',
    tags: ['Product services'],
  }),
  validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
  validator(
    'json',
    z.object({
      currencyCode: z
        .string()
        .meta({
          description: "**currency** in which to display product pricing\n- default: `'USD'`\n",
        })
        .exactOptional(),
      endDate: z
        .string()
        .meta({
          description: '**end date** of the date range to search within (must be in the future)',
        })
        .exactOptional(),
      numAdults: z
        .int()
        .meta({
          description: '**number of adult travelers** who wish to participate\n- default: `1`\n',
        })
        .exactOptional(),
      productCodes: z
        .array(z.string())
        .meta({
          description:
            '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
          examples: [['5010SYDNEY', '2280SUN', '9169P50']],
        })
        .exactOptional(),
      startDate: z
        .string()
        .meta({
          description: '**start date** of the date range to search within (must be in the future)',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
