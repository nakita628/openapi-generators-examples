import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.intersect([
                BasicErrorModelSchema,
                v.partial(
                  v.object({
                    data: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            admission: v.pipe(v.string(), v.description('ignore (Viator only)')),
                            available: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                            bookingEngineId: BookingEngineIdSchema,
                            catIds: v.pipe(
                              v.array(v.pipe(v.number(), v.integer())),
                              v.description(
                                '**list** of unique numeric category identifiers that this product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                              ),
                            ),
                            code: v.pipe(
                              v.string(),
                              v.description('**unique alphanumeric identifier** of *this* product'),
                            ),
                            currencyCode: CurrencyCodeSchema,
                            duration: v.pipe(
                              v.string(),
                              v.description(
                                "**natural-language description** of *this* product's duration",
                              ),
                            ),
                            essential: v.pipe(v.string(), v.description('ignore (Viator only)')),
                            merchantCancellable: v.pipe(
                              v.boolean(),
                              v.description(
                                'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                              ),
                            ),
                            merchantNetPriceFrom: MerchantNetPriceFromSchema,
                            merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema,
                            onRequestPeriod: OnRequestPeriodSchema,
                            onSale: OnSaleSchema,
                            panoramaCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**number** of panoramic images available for *this* product',
                              ),
                            ),
                            pas: v.pipe(
                              v.partial(
                                v.object({
                                  incompleteQuote: v.pipe(
                                    v.boolean(),
                                    v.description('ignore (Viator only)'),
                                  ),
                                  productCode: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**unique alphanumeric identifier** of *this* product',
                                    ),
                                  ),
                                  removedChildAges: v.pipe(
                                    v.array(v.string()),
                                    v.description('ignore (Viator only)'),
                                  ),
                                  tourGrades: v.pipe(
                                    v.record(
                                      v.string(),
                                      v.partial(
                                        v.object({
                                          availDates: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  dateList: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      '**list of dates** on which *this* tour grade is available formatted according to the example',
                                                    ),
                                                  ),
                                                  priceFrom: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      '**lowest sale price** for *this* tour grade formatted according to the example',
                                                    ),
                                                  ),
                                                  priceQuote: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        generalRetailPrice: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            '**general retail price** of *this* tour grade formatted according to the example',
                                                          ),
                                                        ),
                                                        merchantNetPrice: v.pipe(
                                                          v.string(),
                                                          v.description('ignore (Viator only)'),
                                                        ),
                                                        retailPrice: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            '**retail price** of *this* tour grade formatted according to the example',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      '**pricing object** for *this* tour grade',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description(
                                              '**array of objects** with availability and pricing information for *this* tour grade',
                                            ),
                                          ),
                                          bookingEngine: v.pipe(
                                            v.string(),
                                            v.description(
                                              '**booking modality specifier** for *this* tour grade',
                                            ),
                                          ),
                                          description: v.pipe(
                                            v.string(),
                                            v.description(
                                              '**natural-language description** of *this* tour grade',
                                            ),
                                          ),
                                          languageServices: v.pipe(
                                            v.record(v.string(), v.array(v.any())),
                                            v.description(
                                              '**dictionary** of language codes to array of textual language service descriptors available for *this* tour grade',
                                            ),
                                          ),
                                          sapi: v.pipe(
                                            v.boolean(),
                                            v.description('ignore (Viator only)'),
                                          ),
                                          title: v.pipe(
                                            v.string(),
                                            v.description(
                                              '**natural-language title** of *this* tour grade',
                                            ),
                                          ),
                                          tourGradeCode: v.pipe(
                                            v.string(),
                                            v.description(
                                              '**alphanumeric identifier** for *this* tour grade',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      '**dictionary** of tour grade alphanumeric codes to tour grade objects',
                                    ),
                                  ),
                                  travellerMix: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**alphanumeric code** indicating the combination of adults and children being enquired about',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
                              ),
                            ),
                            photoCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**number** of user photos published for *this* product',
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
                                "**URL-formatted name** of *this* product's primary destination",
                              ),
                            ),
                            primaryGroupId: v.pipe(
                              v.string(),
                              v.description('ignore (Viator only)'),
                            ),
                            productUrlName: v.pipe(
                              v.string(),
                              v.description('**URL-formatted name** of *this* product'),
                            ),
                            rating: RatingSchema,
                            reviewCount: ReviewCountSchema,
                            rrp: RrpSchema,
                            rrpFormatted: RrpFormattedSchema,
                            savingAmount: SavingAmountSchema,
                            savingAmountFormated: SavingAmountFormatedSchema,
                            shortDescription: v.pipe(
                              v.string(),
                              v.description(
                                '**natural-language description** (short) of *this* product',
                              ),
                            ),
                            shortTitle: v.pipe(
                              v.string(),
                              v.description(
                                '**natural-language title (shortened)** of *this* product',
                              ),
                            ),
                            sortOrder: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('**sort order** of this result object'),
                            ),
                            specialOfferAvailable: SpecialOfferAvailableSchema,
                            specialReservation: v.pipe(
                              v.boolean(),
                              v.description('ignore (Viator only)'),
                            ),
                            specialReservationDetails: v.pipe(
                              v.string(),
                              v.description('ignore (Viator only)'),
                            ),
                            sslSupported: v.pipe(
                              v.boolean(),
                              v.description('ignore (Viator only)'),
                            ),
                            subCatIds: v.pipe(
                              v.array(v.pipe(v.number(), v.integer())),
                              v.description(
                                '**list** of unique numeric subcategory identifiers that this product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                              ),
                            ),
                            supplierCode: v.pipe(
                              v.string(),
                              v.description("**unique identifier** of *this* product's supplier"),
                            ),
                            supplierName: v.pipe(
                              v.string(),
                              v.description(
                                "**natural-language name** of *this* product's supplier",
                              ),
                            ),
                            thumbnailHiResURL: v.pipe(
                              v.string(),
                              v.description(
                                "**URL** of *this* product's high resolution thumbnail image",
                              ),
                            ),
                            thumbnailURL: v.pipe(
                              v.string(),
                              v.description("**URL** of *this* product's thumbnail image"),
                            ),
                            title: v.pipe(
                              v.string(),
                              v.description('**natural-language title** of *this* product'),
                            ),
                            translationLevel: TranslationLevelSchema,
                            uniqueShortDescription: v.pipe(
                              v.string(),
                              v.description('**natural-language description** of *this* product'),
                            ),
                            videoCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'ignore (Viator only) – videos are not available to partners\n',
                              ),
                            ),
                            webURL: WebURLSchema,
                          }),
                        ),
                      ),
                      v.description('**array** of product objects'),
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
    summary: '/available/products',
    tags: ['Product services'],
  }),
  validator(
    'header',
    v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
  ),
  validator(
    'json',
    v.partial(
      v.object({
        currencyCode: v.pipe(
          v.string(),
          v.description("**currency** in which to display product pricing\n- default: `'USD'`\n"),
        ),
        endDate: v.pipe(
          v.string(),
          v.description('**end date** of the date range to search within (must be in the future)'),
        ),
        numAdults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('**number of adult travelers** who wish to participate\n- default: `1`\n'),
        ),
        productCodes: v.pipe(
          v.array(v.string()),
          v.description(
            '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
          ),
          v.metadata({ examples: [['5010SYDNEY', '2280SUN', '9169P50']] }),
        ),
        startDate: v.pipe(
          v.string(),
          v.description(
            '**start date** of the date range to search within (must be in the future)',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
