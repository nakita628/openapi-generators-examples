import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              toStandardSchemaV1(
                Type.Intersect([
                  BasicErrorModelSchema,
                  Type.Object({
                    data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          admission: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          available: Type.Optional(
                            Type.Boolean({ description: 'ignore (Viator only)' }),
                          ),
                          bookingEngineId: Type.Optional(BookingEngineIdSchema),
                          catIds: Type.Optional(
                            Type.Array(Type.Integer(), {
                              description:
                                '**list** of unique numeric category identifiers that this product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                            }),
                          ),
                          code: Type.Optional(
                            Type.String({
                              description: '**unique alphanumeric identifier** of *this* product',
                            }),
                          ),
                          currencyCode: Type.Optional(CurrencyCodeSchema),
                          duration: Type.Optional(
                            Type.String({
                              description:
                                "**natural-language description** of *this* product's duration",
                            }),
                          ),
                          essential: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          merchantCancellable: Type.Optional(
                            Type.Boolean({
                              description:
                                'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                            }),
                          ),
                          merchantNetPriceFrom: Type.Optional(MerchantNetPriceFromSchema),
                          merchantNetPriceFromFormatted: Type.Optional(
                            MerchantNetPriceFromFormattedSchema,
                          ),
                          onRequestPeriod: Type.Optional(OnRequestPeriodSchema),
                          onSale: Type.Optional(OnSaleSchema),
                          panoramaCount: Type.Optional(
                            Type.Integer({
                              description:
                                '**number** of panoramic images available for *this* product',
                            }),
                          ),
                          pas: Type.Optional(
                            Type.Object(
                              {
                                incompleteQuote: Type.Optional(
                                  Type.Boolean({ description: 'ignore (Viator only)' }),
                                ),
                                productCode: Type.Optional(
                                  Type.String({
                                    description:
                                      '**unique alphanumeric identifier** of *this* product',
                                  }),
                                ),
                                removedChildAges: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'ignore (Viator only)',
                                  }),
                                ),
                                tourGrades: Type.Optional(
                                  Type.Record(
                                    Type.String(),
                                    Type.Object({
                                      availDates: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            dateList: Type.Optional(
                                              Type.String({
                                                description:
                                                  '**list of dates** on which *this* tour grade is available formatted according to the example',
                                              }),
                                            ),
                                            priceFrom: Type.Optional(
                                              Type.String({
                                                description:
                                                  '**lowest sale price** for *this* tour grade formatted according to the example',
                                              }),
                                            ),
                                            priceQuote: Type.Optional(
                                              Type.Object(
                                                {
                                                  generalRetailPrice: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        '**general retail price** of *this* tour grade formatted according to the example',
                                                    }),
                                                  ),
                                                  merchantNetPrice: Type.Optional(
                                                    Type.String({
                                                      description: 'ignore (Viator only)',
                                                    }),
                                                  ),
                                                  retailPrice: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        '**retail price** of *this* tour grade formatted according to the example',
                                                    }),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    '**pricing object** for *this* tour grade',
                                                },
                                              ),
                                            ),
                                          }),
                                          {
                                            description:
                                              '**array of objects** with availability and pricing information for *this* tour grade',
                                          },
                                        ),
                                      ),
                                      bookingEngine: Type.Optional(
                                        Type.String({
                                          description:
                                            '**booking modality specifier** for *this* tour grade',
                                        }),
                                      ),
                                      description: Type.Optional(
                                        Type.String({
                                          description:
                                            '**natural-language description** of *this* tour grade',
                                        }),
                                      ),
                                      languageServices: Type.Optional(
                                        Type.Record(Type.String(), Type.Array(Type.Any()), {
                                          description:
                                            '**dictionary** of language codes to array of textual language service descriptors available for *this* tour grade',
                                        }),
                                      ),
                                      sapi: Type.Optional(
                                        Type.Boolean({ description: 'ignore (Viator only)' }),
                                      ),
                                      title: Type.Optional(
                                        Type.String({
                                          description:
                                            '**natural-language title** of *this* tour grade',
                                        }),
                                      ),
                                      tourGradeCode: Type.Optional(
                                        Type.String({
                                          description:
                                            '**alphanumeric identifier** for *this* tour grade',
                                        }),
                                      ),
                                    }),
                                    {
                                      description:
                                        '**dictionary** of tour grade alphanumeric codes to tour grade objects',
                                    },
                                  ),
                                ),
                                travellerMix: Type.Optional(
                                  Type.String({
                                    description:
                                      '**alphanumeric code** indicating the combination of adults and children being enquired about',
                                  }),
                                ),
                              },
                              {
                                description:
                                  '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
                              },
                            ),
                          ),
                          photoCount: Type.Optional(
                            Type.Integer({
                              description: '**number** of user photos published for *this* product',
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
                                "**URL-formatted name** of *this* product's primary destination",
                            }),
                          ),
                          primaryGroupId: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          productUrlName: Type.Optional(
                            Type.String({
                              description: '**URL-formatted name** of *this* product',
                            }),
                          ),
                          rating: Type.Optional(RatingSchema),
                          reviewCount: Type.Optional(ReviewCountSchema),
                          rrp: Type.Optional(RrpSchema),
                          rrpFormatted: Type.Optional(RrpFormattedSchema),
                          savingAmount: Type.Optional(SavingAmountSchema),
                          savingAmountFormated: Type.Optional(SavingAmountFormatedSchema),
                          shortDescription: Type.Optional(
                            Type.String({
                              description:
                                '**natural-language description** (short) of *this* product',
                            }),
                          ),
                          shortTitle: Type.Optional(
                            Type.String({
                              description:
                                '**natural-language title (shortened)** of *this* product',
                            }),
                          ),
                          sortOrder: Type.Optional(
                            Type.Integer({ description: '**sort order** of this result object' }),
                          ),
                          specialOfferAvailable: Type.Optional(SpecialOfferAvailableSchema),
                          specialReservation: Type.Optional(
                            Type.Boolean({ description: 'ignore (Viator only)' }),
                          ),
                          specialReservationDetails: Type.Optional(
                            Type.String({ description: 'ignore (Viator only)' }),
                          ),
                          sslSupported: Type.Optional(
                            Type.Boolean({ description: 'ignore (Viator only)' }),
                          ),
                          subCatIds: Type.Optional(
                            Type.Array(Type.Integer(), {
                              description:
                                '**list** of unique numeric subcategory identifiers that this product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                            }),
                          ),
                          supplierCode: Type.Optional(
                            Type.String({
                              description: "**unique identifier** of *this* product's supplier",
                            }),
                          ),
                          supplierName: Type.Optional(
                            Type.String({
                              description: "**natural-language name** of *this* product's supplier",
                            }),
                          ),
                          thumbnailHiResURL: Type.Optional(
                            Type.String({
                              description:
                                "**URL** of *this* product's high resolution thumbnail image",
                            }),
                          ),
                          thumbnailURL: Type.Optional(
                            Type.String({
                              description: "**URL** of *this* product's thumbnail image",
                            }),
                          ),
                          title: Type.Optional(
                            Type.String({
                              description: '**natural-language title** of *this* product',
                            }),
                          ),
                          translationLevel: Type.Optional(TranslationLevelSchema),
                          uniqueShortDescription: Type.Optional(
                            Type.String({
                              description: '**natural-language description** of *this* product',
                            }),
                          ),
                          videoCount: Type.Optional(
                            Type.Integer({
                              description:
                                'ignore (Viator only) – videos are not available to partners\n',
                            }),
                          ),
                          webURL: Type.Optional(WebURLSchema),
                        }),
                        { description: '**array** of product objects' },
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
    summary: '/available/products',
    tags: ['Product services'],
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        currencyCode: Type.Optional(
          Type.String({
            description: "**currency** in which to display product pricing\n- default: `'USD'`\n",
          }),
        ),
        endDate: Type.Optional(
          Type.String({
            description: '**end date** of the date range to search within (must be in the future)',
          }),
        ),
        numAdults: Type.Optional(
          Type.Integer({
            description: '**number of adult travelers** who wish to participate\n- default: `1`\n',
          }),
        ),
        productCodes: Type.Optional(
          Type.Array(Type.String(), {
            description:
              '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
            examples: [['5010SYDNEY', '2280SUN', '9169P50']],
          }),
        ),
        startDate: Type.Optional(
          Type.String({
            description:
              '**start date** of the date range to search within (must be in the future)',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
