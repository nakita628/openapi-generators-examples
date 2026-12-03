import { t, type UnwrapSchema } from 'elysia'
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
} from '../../components/schemas'

export const AvailableModel = {
  availableProductsHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  availableProductsBody: t.Object({
    currencyCode: t.Optional(
      t.String({
        description: "**currency** in which to display product pricing\n- default: `'USD'`\n",
      }),
    ),
    endDate: t.Optional(
      t.String({
        description: '**end date** of the date range to search within (must be in the future)',
      }),
    ),
    numAdults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '**number of adult travelers** who wish to participate\n- default: `1`\n',
      }),
    ),
    productCodes: t.Optional(
      t.Array(t.String(), {
        example: ['5010SYDNEY', '2280SUN', '9169P50'],
        description:
          '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
      }),
    ),
    startDate: t.Optional(
      t.String({
        description: '**start date** of the date range to search within (must be in the future)',
      }),
    ),
  }),
  availableProductsResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            admission: t.Optional(t.String({ description: 'ignore (Viator only)' })),
            available: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
            bookingEngineId: t.Optional(BookingEngineIdSchema),
            catIds: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  '**list** of unique numeric category identifiers that this product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              }),
            ),
            code: t.Optional(
              t.String({ description: '**unique alphanumeric identifier** of *this* product' }),
            ),
            currencyCode: t.Optional(CurrencyCodeSchema),
            duration: t.Optional(
              t.String({
                description: "**natural-language description** of *this* product's duration",
              }),
            ),
            essential: t.Optional(t.String({ description: 'ignore (Viator only)' })),
            merchantCancellable: t.Optional(
              t.Boolean({
                description:
                  'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
              }),
            ),
            merchantNetPriceFrom: t.Optional(MerchantNetPriceFromSchema),
            merchantNetPriceFromFormatted: t.Optional(MerchantNetPriceFromFormattedSchema),
            onRequestPeriod: t.Optional(OnRequestPeriodSchema),
            onSale: t.Optional(OnSaleSchema),
            panoramaCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**number** of panoramic images available for *this* product',
              }),
            ),
            pas: t.Optional(
              t.Object(
                {
                  incompleteQuote: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
                  productCode: t.Optional(
                    t.String({
                      description: '**unique alphanumeric identifier** of *this* product',
                    }),
                  ),
                  removedChildAges: t.Optional(
                    t.Array(t.String(), { description: 'ignore (Viator only)' }),
                  ),
                  tourGrades: t.Optional(
                    t.Record(
                      t.String(),
                      t.Object({
                        availDates: t.Optional(
                          t.Array(
                            t.Object({
                              dateList: t.Optional(
                                t.String({
                                  description:
                                    '**list of dates** on which *this* tour grade is available formatted according to the example',
                                }),
                              ),
                              priceFrom: t.Optional(
                                t.String({
                                  description:
                                    '**lowest sale price** for *this* tour grade formatted according to the example',
                                }),
                              ),
                              priceQuote: t.Optional(
                                t.Object(
                                  {
                                    generalRetailPrice: t.Optional(
                                      t.String({
                                        description:
                                          '**general retail price** of *this* tour grade formatted according to the example',
                                      }),
                                    ),
                                    merchantNetPrice: t.Optional(
                                      t.String({ description: 'ignore (Viator only)' }),
                                    ),
                                    retailPrice: t.Optional(
                                      t.String({
                                        description:
                                          '**retail price** of *this* tour grade formatted according to the example',
                                      }),
                                    ),
                                  },
                                  { description: '**pricing object** for *this* tour grade' },
                                ),
                              ),
                            }),
                            {
                              description:
                                '**array of objects** with availability and pricing information for *this* tour grade',
                            },
                          ),
                        ),
                        bookingEngine: t.Optional(
                          t.String({
                            description: '**booking modality specifier** for *this* tour grade',
                          }),
                        ),
                        description: t.Optional(
                          t.String({
                            description: '**natural-language description** of *this* tour grade',
                          }),
                        ),
                        languageServices: t.Optional(
                          t.Record(t.String(), t.Array(t.Unknown()), {
                            description:
                              '**dictionary** of language codes to array of textual language service descriptors available for *this* tour grade',
                          }),
                        ),
                        sapi: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
                        title: t.Optional(
                          t.String({
                            description: '**natural-language title** of *this* tour grade',
                          }),
                        ),
                        tourGradeCode: t.Optional(
                          t.String({
                            description: '**alphanumeric identifier** for *this* tour grade',
                          }),
                        ),
                      }),
                      {
                        description:
                          '**dictionary** of tour grade alphanumeric codes to tour grade objects',
                      },
                    ),
                  ),
                  travellerMix: t.Optional(
                    t.String({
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
            photoCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**number** of user photos published for *this* product',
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
                description: "**URL-formatted name** of *this* product's primary destination",
              }),
            ),
            primaryGroupId: t.Optional(t.String({ description: 'ignore (Viator only)' })),
            productUrlName: t.Optional(
              t.String({ description: '**URL-formatted name** of *this* product' }),
            ),
            rating: t.Optional(RatingSchema),
            reviewCount: t.Optional(ReviewCountSchema),
            rrp: t.Optional(RrpSchema),
            rrpFormatted: t.Optional(RrpFormattedSchema),
            savingAmount: t.Optional(SavingAmountSchema),
            savingAmountFormated: t.Optional(SavingAmountFormatedSchema),
            shortDescription: t.Optional(
              t.String({
                description: '**natural-language description** (short) of *this* product',
              }),
            ),
            shortTitle: t.Optional(
              t.String({ description: '**natural-language title (shortened)** of *this* product' }),
            ),
            sortOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**sort order** of this result object',
              }),
            ),
            specialOfferAvailable: t.Optional(SpecialOfferAvailableSchema),
            specialReservation: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
            specialReservationDetails: t.Optional(
              t.String({ description: 'ignore (Viator only)' }),
            ),
            sslSupported: t.Optional(t.Boolean({ description: 'ignore (Viator only)' })),
            subCatIds: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  '**list** of unique numeric subcategory identifiers that this product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              }),
            ),
            supplierCode: t.Optional(
              t.String({ description: "**unique identifier** of *this* product's supplier" }),
            ),
            supplierName: t.Optional(
              t.String({ description: "**natural-language name** of *this* product's supplier" }),
            ),
            thumbnailHiResURL: t.Optional(
              t.String({
                description: "**URL** of *this* product's high resolution thumbnail image",
              }),
            ),
            thumbnailURL: t.Optional(
              t.String({ description: "**URL** of *this* product's thumbnail image" }),
            ),
            title: t.Optional(
              t.String({ description: '**natural-language title** of *this* product' }),
            ),
            translationLevel: t.Optional(TranslationLevelSchema),
            uniqueShortDescription: t.Optional(
              t.String({ description: '**natural-language description** of *this* product' }),
            ),
            videoCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'ignore (Viator only) – videos are not available to partners\n',
              }),
            ),
            webURL: t.Optional(WebURLSchema),
          }),
          { description: '**array** of product objects' },
        ),
      ),
    }),
  ]),
} as const

export type AvailableModel = {
  [k in keyof typeof AvailableModel]: UnwrapSchema<(typeof AvailableModel)[k]>
}
