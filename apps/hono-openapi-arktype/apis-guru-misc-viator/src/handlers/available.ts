import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type(BasicErrorModelSchema).and(
                type({
                  'data?': type(
                    type({
                      'admission?': type('string').describe('ignore (Viator only)'),
                      'available?': type('boolean').describe('ignore (Viator only)'),
                      'bookingEngineId?': BookingEngineIdSchema,
                      'catIds?': type('number.integer[]').describe(
                        '**list** of unique numeric category identifiers that this product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                      ),
                      'code?': type('string').describe(
                        '**unique alphanumeric identifier** of *this* product',
                      ),
                      'currencyCode?': CurrencyCodeSchema,
                      'duration?': type('string').describe(
                        "**natural-language description** of *this* product's duration",
                      ),
                      'essential?': type('string').describe('ignore (Viator only)'),
                      'merchantCancellable?': type('boolean').describe(
                        'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                      ),
                      'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
                      'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
                      'onRequestPeriod?': OnRequestPeriodSchema,
                      'onSale?': OnSaleSchema,
                      'panoramaCount?': type('number.integer').describe(
                        '**number** of panoramic images available for *this* product',
                      ),
                      'pas?': type({
                        'incompleteQuote?': type('boolean').describe('ignore (Viator only)'),
                        'productCode?': type('string').describe(
                          '**unique alphanumeric identifier** of *this* product',
                        ),
                        'removedChildAges?': type('string[]').describe('ignore (Viator only)'),
                        'tourGrades?': type({
                          '[string]': type({
                            'availDates?': type(
                              type({
                                'dateList?': type('string').describe(
                                  '**list of dates** on which *this* tour grade is available formatted according to the example',
                                ),
                                'priceFrom?': type('string').describe(
                                  '**lowest sale price** for *this* tour grade formatted according to the example',
                                ),
                                'priceQuote?': type({
                                  'generalRetailPrice?': type('string').describe(
                                    '**general retail price** of *this* tour grade formatted according to the example',
                                  ),
                                  'merchantNetPrice?':
                                    type('string').describe('ignore (Viator only)'),
                                  'retailPrice?': type('string').describe(
                                    '**retail price** of *this* tour grade formatted according to the example',
                                  ),
                                }).describe('**pricing object** for *this* tour grade'),
                              }),
                            )
                              .array()
                              .describe(
                                '**array of objects** with availability and pricing information for *this* tour grade',
                              ),
                            'bookingEngine?': type('string').describe(
                              '**booking modality specifier** for *this* tour grade',
                            ),
                            'description?': type('string').describe(
                              '**natural-language description** of *this* tour grade',
                            ),
                            'languageServices?': type({ '[string]': 'unknown[]' }).describe(
                              '**dictionary** of language codes to array of textual language service descriptors available for *this* tour grade',
                            ),
                            'sapi?': type('boolean').describe('ignore (Viator only)'),
                            'title?': type('string').describe(
                              '**natural-language title** of *this* tour grade',
                            ),
                            'tourGradeCode?': type('string').describe(
                              '**alphanumeric identifier** for *this* tour grade',
                            ),
                          }),
                        }).describe(
                          '**dictionary** of tour grade alphanumeric codes to tour grade objects',
                        ),
                        'travellerMix?': type('string').describe(
                          '**alphanumeric code** indicating the combination of adults and children being enquired about',
                        ),
                      }).describe(
                        '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
                      ),
                      'photoCount?': type('number.integer').describe(
                        '**number** of user photos published for *this* product',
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
                        "**URL-formatted name** of *this* product's primary destination",
                      ),
                      'primaryGroupId?': type('string').describe('ignore (Viator only)'),
                      'productUrlName?': type('string').describe(
                        '**URL-formatted name** of *this* product',
                      ),
                      'rating?': RatingSchema,
                      'reviewCount?': ReviewCountSchema,
                      'rrp?': RrpSchema,
                      'rrpFormatted?': RrpFormattedSchema,
                      'savingAmount?': SavingAmountSchema,
                      'savingAmountFormated?': SavingAmountFormatedSchema,
                      'shortDescription?': type('string').describe(
                        '**natural-language description** (short) of *this* product',
                      ),
                      'shortTitle?': type('string').describe(
                        '**natural-language title (shortened)** of *this* product',
                      ),
                      'sortOrder?': type('number.integer').describe(
                        '**sort order** of this result object',
                      ),
                      'specialOfferAvailable?': SpecialOfferAvailableSchema,
                      'specialReservation?': type('boolean').describe('ignore (Viator only)'),
                      'specialReservationDetails?': type('string').describe('ignore (Viator only)'),
                      'sslSupported?': type('boolean').describe('ignore (Viator only)'),
                      'subCatIds?': type('number.integer[]').describe(
                        '**list** of unique numeric subcategory identifiers that this product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                      ),
                      'supplierCode?': type('string').describe(
                        "**unique identifier** of *this* product's supplier",
                      ),
                      'supplierName?': type('string').describe(
                        "**natural-language name** of *this* product's supplier",
                      ),
                      'thumbnailHiResURL?': type('string').describe(
                        "**URL** of *this* product's high resolution thumbnail image",
                      ),
                      'thumbnailURL?': type('string').describe(
                        "**URL** of *this* product's thumbnail image",
                      ),
                      'title?': type('string').describe(
                        '**natural-language title** of *this* product',
                      ),
                      'translationLevel?': TranslationLevelSchema,
                      'uniqueShortDescription?': type('string').describe(
                        '**natural-language description** of *this* product',
                      ),
                      'videoCount?': type('number.integer').describe(
                        'ignore (Viator only) – videos are not available to partners\n',
                      ),
                      'webURL?': WebURLSchema,
                    }),
                  )
                    .array()
                    .describe('**array** of product objects'),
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
  validator('header', type({ 'accept-language': 'string' })),
  validator(
    'json',
    type({
      'currencyCode?': type('string').describe(
        "**currency** in which to display product pricing\n- default: `'USD'`\n",
      ),
      'endDate?': type('string').describe(
        '**end date** of the date range to search within (must be in the future)',
      ),
      'numAdults?': type('number.integer').describe(
        '**number of adult travelers** who wish to participate\n- default: `1`\n',
      ),
      'productCodes?': type('string[]').describe(
        '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
      ),
      'startDate?': type('string').describe(
        '**start date** of the date range to search within (must be in the future)',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
