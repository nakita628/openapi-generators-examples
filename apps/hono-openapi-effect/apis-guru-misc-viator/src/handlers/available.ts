import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = BasicErrorModelSchema
                  const M1 = Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          admission: Schema.optionalKey(
                            Schema.String.annotate({ description: 'ignore (Viator only)' }),
                          ),
                          available: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                          ),
                          bookingEngineId: Schema.optionalKey(BookingEngineIdSchema),
                          catIds: Schema.optionalKey(
                            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                              description:
                                '**list** of unique numeric category identifiers that this product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                            }),
                          ),
                          code: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '**unique alphanumeric identifier** of *this* product',
                            }),
                          ),
                          currencyCode: Schema.optionalKey(CurrencyCodeSchema),
                          duration: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**natural-language description** of *this* product's duration",
                            }),
                          ),
                          essential: Schema.optionalKey(
                            Schema.String.annotate({ description: 'ignore (Viator only)' }),
                          ),
                          merchantCancellable: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                            }),
                          ),
                          merchantNetPriceFrom: Schema.optionalKey(MerchantNetPriceFromSchema),
                          merchantNetPriceFromFormatted: Schema.optionalKey(
                            MerchantNetPriceFromFormattedSchema,
                          ),
                          onRequestPeriod: Schema.optionalKey(OnRequestPeriodSchema),
                          onSale: Schema.optionalKey(OnSaleSchema),
                          panoramaCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                '**number** of panoramic images available for *this* product',
                            }),
                          ),
                          pas: Schema.optionalKey(
                            Schema.Struct({
                              incompleteQuote: Schema.optionalKey(
                                Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                              ),
                              productCode: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    '**unique alphanumeric identifier** of *this* product',
                                }),
                              ),
                              removedChildAges: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description: 'ignore (Viator only)',
                                }),
                              ),
                              tourGrades: Schema.optionalKey(
                                Schema.Record(
                                  Schema.String,
                                  Schema.Struct({
                                    availDates: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          dateList: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                '**list of dates** on which *this* tour grade is available formatted according to the example',
                                            }),
                                          ),
                                          priceFrom: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                '**lowest sale price** for *this* tour grade formatted according to the example',
                                            }),
                                          ),
                                          priceQuote: Schema.optionalKey(
                                            Schema.Struct({
                                              generalRetailPrice: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    '**general retail price** of *this* tour grade formatted according to the example',
                                                }),
                                              ),
                                              merchantNetPrice: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description: 'ignore (Viator only)',
                                                }),
                                              ),
                                              retailPrice: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    '**retail price** of *this* tour grade formatted according to the example',
                                                }),
                                              ),
                                            }).annotate({
                                              description:
                                                '**pricing object** for *this* tour grade',
                                            }),
                                          ),
                                        }),
                                      ).annotate({
                                        description:
                                          '**array of objects** with availability and pricing information for *this* tour grade',
                                      }),
                                    ),
                                    bookingEngine: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          '**booking modality specifier** for *this* tour grade',
                                      }),
                                    ),
                                    description: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          '**natural-language description** of *this* tour grade',
                                      }),
                                    ),
                                    languageServices: Schema.optionalKey(
                                      Schema.Record(
                                        Schema.String,
                                        Schema.Array(Schema.Unknown),
                                      ).annotate({
                                        description:
                                          '**dictionary** of language codes to array of textual language service descriptors available for *this* tour grade',
                                      }),
                                    ),
                                    sapi: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description: 'ignore (Viator only)',
                                      }),
                                    ),
                                    title: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          '**natural-language title** of *this* tour grade',
                                      }),
                                    ),
                                    tourGradeCode: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          '**alphanumeric identifier** for *this* tour grade',
                                      }),
                                    ),
                                  }),
                                ).annotate({
                                  description:
                                    '**dictionary** of tour grade alphanumeric codes to tour grade objects',
                                }),
                              ),
                              travellerMix: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    '**alphanumeric code** indicating the combination of adults and children being enquired about',
                                }),
                              ),
                            }).annotate({
                              description:
                                '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
                            }),
                          ),
                          photoCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '**number** of user photos published for *this* product',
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
                                "**URL-formatted name** of *this* product's primary destination",
                            }),
                          ),
                          primaryGroupId: Schema.optionalKey(
                            Schema.String.annotate({ description: 'ignore (Viator only)' }),
                          ),
                          productUrlName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '**URL-formatted name** of *this* product',
                            }),
                          ),
                          rating: Schema.optionalKey(RatingSchema),
                          reviewCount: Schema.optionalKey(ReviewCountSchema),
                          rrp: Schema.optionalKey(RrpSchema),
                          rrpFormatted: Schema.optionalKey(RrpFormattedSchema),
                          savingAmount: Schema.optionalKey(SavingAmountSchema),
                          savingAmountFormated: Schema.optionalKey(SavingAmountFormatedSchema),
                          shortDescription: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**natural-language description** (short) of *this* product',
                            }),
                          ),
                          shortTitle: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**natural-language title (shortened)** of *this* product',
                            }),
                          ),
                          sortOrder: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '**sort order** of this result object',
                            }),
                          ),
                          specialOfferAvailable: Schema.optionalKey(SpecialOfferAvailableSchema),
                          specialReservation: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                          ),
                          specialReservationDetails: Schema.optionalKey(
                            Schema.String.annotate({ description: 'ignore (Viator only)' }),
                          ),
                          sslSupported: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                          ),
                          subCatIds: Schema.optionalKey(
                            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                              description:
                                '**list** of unique numeric subcategory identifiers that this product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                            }),
                          ),
                          supplierCode: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "**unique identifier** of *this* product's supplier",
                            }),
                          ),
                          supplierName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "**natural-language name** of *this* product's supplier",
                            }),
                          ),
                          thumbnailHiResURL: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "**URL** of *this* product's high resolution thumbnail image",
                            }),
                          ),
                          thumbnailURL: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "**URL** of *this* product's thumbnail image",
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '**natural-language title** of *this* product',
                            }),
                          ),
                          translationLevel: Schema.optionalKey(TranslationLevelSchema),
                          uniqueShortDescription: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '**natural-language description** of *this* product',
                            }),
                          ),
                          videoCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'ignore (Viator only) – videos are not available to partners\n',
                            }),
                          ),
                          webURL: Schema.optionalKey(WebURLSchema),
                        }),
                      ).annotate({ description: '**array** of product objects' }),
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
    summary: '/available/products',
    tags: ['Product services'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        currencyCode: Schema.optionalKey(
          Schema.String.annotate({
            description: "**currency** in which to display product pricing\n- default: `'USD'`\n",
          }),
        ),
        endDate: Schema.optionalKey(
          Schema.String.annotate({
            description: '**end date** of the date range to search within (must be in the future)',
          }),
        ),
        numAdults: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: '**number of adult travelers** who wish to participate\n- default: `1`\n',
          }),
        ),
        productCodes: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
            jsonSchemaExamples: [['5010SYDNEY', '2280SUN', '9169P50']],
          }),
        ),
        startDate: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '**start date** of the date range to search within (must be in the future)',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
