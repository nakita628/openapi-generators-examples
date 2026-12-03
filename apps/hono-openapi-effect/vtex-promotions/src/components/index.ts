import { Schema } from 'effect'

export const ParamSchema = Schema.Struct({ name: Schema.String, value: Schema.String })
  .annotate({ jsonSchemaExamples: [{ name: 'Seller@CatalogSystem', value: '1' }] })
  .annotate({ identifier: 'Param' })

export type Param = Schema.Schema.Type<typeof ParamSchema>

export const ItemSchema = Schema.Struct({
  id: Schema.String,
  index: Schema.Number.check(Schema.isInt32()),
  isGift: Schema.Boolean,
  logisticsInfos: Schema.Array(Schema.String).annotate({ description: '' }),
  measurementUnit: Schema.String,
  params: Schema.Array(ParamSchema).annotate({ description: '' }),
  priceSheet: Schema.Array(Schema.String).annotate({ description: '' }),
  priceTags: Schema.Array(Schema.String).annotate({ description: '' }),
  productSpecifications: Schema.Array(Schema.String).annotate({ description: '' }),
  quantity: Schema.Number.check(Schema.isInt32()),
  sellerId: Schema.String,
  unitMultiplier: Schema.Number.check(Schema.isInt32()),
})
  .annotate({
    jsonSchemaExamples: [
      {
        id: '160',
        index: 0,
        isGift: false,
        logisticsInfos: [],
        measurementUnit: 'un',
        params: [
          { name: 'Seller@CatalogSystem', value: '1' },
          { name: 'product@CatalogSystem', value: '94' },
        ],
        priceSheet: [],
        priceTags: [],
        productSpecifications: [],
        quantity: 3,
        sellerId: '1',
        unitMultiplier: 1,
      },
    ],
  })
  .annotate({ identifier: 'Item' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const CalculatediscountsandtaxesBundlesRequestSchema = Schema.Struct({
  isShoppingCart: Schema.Boolean,
  items: Schema.Array(ItemSchema).annotate({ description: '' }),
  origin: Schema.String,
  params: Schema.Array(ParamSchema).annotate({ description: '' }),
  profileId: Schema.String,
  salesChannel: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        isShoppingCart: true,
        items: [
          {
            id: '160',
            index: 0,
            isGift: false,
            logisticsInfos: [],
            measurementUnit: 'un',
            params: [
              { name: 'Seller@CatalogSystem', value: '1' },
              { name: 'product@CatalogSystem', value: '94' },
            ],
            priceSheet: [],
            priceTags: [],
            productSpecifications: [],
            quantity: 3,
            sellerId: '1',
            unitMultiplier: 1,
          },
        ],
        origin: 'Marketplace',
        params: [
          { name: 'product@CatalogSystem', value: '2662' },
          { name: 'couponCode@Marketing', value: 'coupon' },
        ],
        profileId: 'aa',
        salesChannel: '1',
      },
    ],
  })
  .annotate({ identifier: 'Calculatediscountsandtaxes_Bundles_Request' })

export type CalculatediscountsandtaxesBundlesRequest = Schema.Schema.Type<
  typeof CalculatediscountsandtaxesBundlesRequestSchema
>

export const GetPromotionsSchema = Schema.Array(
  Schema.Struct({
    Campaigns: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Campaign Audience.',
          jsonSchemaExamples: ['Campaign Audience example'],
        }),
      ).annotate({ description: 'Array with campaign audiences that activate this promotion.' }),
    ),
    activateGiftsMultiplier: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If set as `true`, it activates gifts Multiplier.',
        jsonSchemaExamples: [false],
      }),
    ),
    areSalesChannelIdsExclusive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
      }),
    ),
    beginDate: Schema.optionalKey(
      Schema.String.annotate({ description: 'Promotion Begin Date (UTC).' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Promotion internal description.' }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.annotate({ description: 'Promotion End Date (UTC).' }),
    ),
    hasMaxPricePerItem: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Defines if there is a maximum price per item.' }),
    ),
    idCalculatorConfiguration: Schema.optionalKey(
      Schema.String.annotate({ description: 'Promotion ID.' }),
    ),
    idsSalesChannel: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'Trade Policy ID.' })).annotate({
        description: 'List of Trade Policies that activate this promotion.',
      }),
    ),
    isActive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set as `true` the promotion is activated. If set as `false` the promotion is deactivated.',
      }),
    ),
    isArchived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
      }),
    ),
    isTax: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Defines if it is a tax.' })),
    lastModifiedUtc: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Date and time when the promotion was last modified (UTC).',
      }),
    ),
    maxUsage: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Defines how many times the promotion can be used.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Promotion Name.' })),
    percentualTax: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Percentual tax applied.' }),
    ),
    scope: Schema.optionalKey(
      Schema.Struct({
        allCatalog: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Determines if the promotion applies to all products in the Catalog (`true`) or not (`false`).',
            jsonSchemaExamples: [false],
          }),
        ),
        brands: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of brands which activate or deactivate the promotion.',
            jsonSchemaExamples: [1],
          }),
        ),
        brandsAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
            jsonSchemaExamples: [true],
          }),
        ),
        categories: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of categories which activate or deactivate the promotion.',
            jsonSchemaExamples: [1],
          }),
        ),
        categoriesAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
            jsonSchemaExamples: [true],
          }),
        ),
        collections: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of collections which activate or deactivate the promotion.',
            jsonSchemaExamples: [1],
          }),
        ),
        collectionsAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
            jsonSchemaExamples: [true],
          }),
        ),
        products: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of products which activate or deactivate the promotion.',
            jsonSchemaExamples: [1],
          }),
        ),
        productsAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
            jsonSchemaExamples: [true],
          }),
        ),
        sellers: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of sellers which activate or deactivate the promotion.',
            jsonSchemaExamples: [0],
          }),
        ),
        sellersAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this promotion will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
            jsonSchemaExamples: [false],
          }),
        ),
        skus: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of SKUs which activate or deactivate the promotion.',
            jsonSchemaExamples: [1],
          }),
        ),
        skusAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
            jsonSchemaExamples: [true],
          }),
        ),
      }).annotate({ description: 'Scope of the promotion.' }),
    ),
    status: Schema.optionalKey(Schema.String.annotate({ description: 'Status of the promotion.' })),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Defines the type of promotion.' }),
    ),
    utmCampain: Schema.optionalKey(Schema.String.annotate({ description: 'utmCampaign code.' })),
    utmSource: Schema.optionalKey(Schema.String.annotate({ description: 'utmSource code.' })),
    utmiCampaign: Schema.optionalKey(Schema.String.annotate({ description: 'utmiCampaign code.' })),
  }).annotate({ description: 'Object with information about a promotion.' }),
)
  .annotate({ description: 'Array with promotions.' })
  .annotate({ identifier: 'GetPromotions' })

export type GetPromotions = Schema.Schema.Type<typeof GetPromotionsSchema>

export const GetTaxesSchema = Schema.Array(
  Schema.Struct({
    Campaigns: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Campaign Audience.',
          jsonSchemaExamples: ['Campaign Audience example'],
        }),
      ).annotate({ description: 'Array with campaign audiences that activate this tax.' }),
    ),
    activateGiftsMultiplier: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If set as `true`, it activates gifts Multiplier.',
        jsonSchemaExamples: [false],
      }),
    ),
    areSalesChannelIdsExclusive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `false`, this tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this tax not to be applied.',
      }),
    ),
    beginDate: Schema.optionalKey(Schema.String.annotate({ description: 'Tax start date (UTC).' })),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Tax internal description.' }),
    ),
    endDate: Schema.optionalKey(Schema.String.annotate({ description: 'Tax end date (UTC).' })),
    hasMaxPricePerItem: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Defines if there is a maximum price per item.' }),
    ),
    idCalculatorConfiguration: Schema.optionalKey(
      Schema.String.annotate({ description: 'Tax ID.' }),
    ),
    idsSalesChannel: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'Trade Policy ID.' })).annotate({
        description: 'List of Trade Policies that activate this tax.',
      }),
    ),
    isActive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set as `true` the tax is activated. If set as `false` the tax is deactivated.',
      }),
    ),
    isArchived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set as `true` the tax is archived. If set as `false` the tax is not archived.',
      }),
    ),
    isTax: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Defines if it is a tax.' })),
    lastModifiedUtc: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Date and time when the tax was last modified (UTC).',
      }),
    ),
    maxUsage: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Defines how many times the tax can be used.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Tax name.' })),
    percentualTax: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Percentual tax applied.' }),
    ),
    scope: Schema.optionalKey(
      Schema.Struct({
        allCatalog: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Determines if the tax applies to all products in the Catalog (`true`) or not (`false`).',
            jsonSchemaExamples: [false],
          }),
        ),
        brands: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of brands which activate or deactivate the tax.',
            jsonSchemaExamples: [1],
          }),
        ),
        brandsAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this tax not to be applied.',
            jsonSchemaExamples: [true],
          }),
        ),
        categories: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of categories which activate or deactivate the tax.',
            jsonSchemaExamples: [1],
          }),
        ),
        categoriesAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this tax not to be applied.',
            jsonSchemaExamples: [true],
          }),
        ),
        collections: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of collections which activate or deactivate the tax.',
            jsonSchemaExamples: [1],
          }),
        ),
        collectionsAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this tax not to be applied.',
            jsonSchemaExamples: [true],
          }),
        ),
        products: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of products which activate or deactivate the tax.',
            jsonSchemaExamples: [1],
          }),
        ),
        productsAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this tax not to be applied.',
            jsonSchemaExamples: [true],
          }),
        ),
        sellers: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of sellers which activate or deactivate the tax.',
            jsonSchemaExamples: [0],
          }),
        ),
        sellersAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this tax will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this tax not to be applied.',
            jsonSchemaExamples: [false],
          }),
        ),
        skus: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Quantity of SKUs which activate or deactivate the tax.',
            jsonSchemaExamples: [1],
          }),
        ),
        skusAreInclusive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, this tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this tax not to be applied.',
            jsonSchemaExamples: [true],
          }),
        ),
      }).annotate({ description: 'Scope of the tax.' }),
    ),
    status: Schema.optionalKey(Schema.String.annotate({ description: 'Status of the tax.' })),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'Defines the type of tax.' })),
    utmCampain: Schema.optionalKey(Schema.String.annotate({ description: 'utmCampaign code.' })),
    utmSource: Schema.optionalKey(Schema.String.annotate({ description: 'utmSource code.' })),
    utmiCampaign: Schema.optionalKey(Schema.String.annotate({ description: 'utmiCampaign code.' })),
  }).annotate({ description: 'Object with information about a tax.' }),
)
  .annotate({ description: 'Array with taxes.' })
  .annotate({ identifier: 'GetTaxes' })

export type GetTaxes = Schema.Schema.Type<typeof GetTaxesSchema>

export const PricebycontextRequestSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  itemId: Schema.Number.check(Schema.isInt32()),
  salesChannel: Schema.Number.check(Schema.isInt32()),
  sellerId: Schema.String,
  validFrom: Schema.String,
  validTo: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        id: 6324,
        itemId: 2390148,
        salesChannel: 1,
        sellerId: '1',
        validFrom: '1900-01-01T00:00:00',
        validTo: '4000-01-01T00:00:00',
      },
    ],
  })
  .annotate({ identifier: 'PricebycontextRequest' })

export type PricebycontextRequest = Schema.Schema.Type<typeof PricebycontextRequestSchema>

export const SavepriceRequestSchema = Schema.Struct({
  itemId: Schema.Number.check(Schema.isInt32()),
  listPrice: Schema.Number.check(Schema.isInt32()),
  price: Schema.Number.check(Schema.isInt32()),
  salesChannel: Schema.Number.check(Schema.isInt32()),
  sellerId: Schema.Number.check(Schema.isInt32()),
  validFrom: Schema.String,
  validTo: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        itemId: 2390148,
        listPrice: 1,
        price: 1,
        salesChannel: 1,
        sellerId: 1,
        validFrom: '2016-01-01T02:00:00Z',
        validTo: '2017-01-01T02:00:00Z',
      },
    ],
  })
  .annotate({ identifier: 'SavepriceRequest' })

export type SavepriceRequest = Schema.Schema.Type<typeof SavepriceRequestSchema>

export const UsagenotificationRequestSchema = Schema.Struct({
  accountId: Schema.String,
  calculatorIds: Schema.Array(Schema.String).annotate({ description: '' }),
  coupon: Schema.String,
  itemsCount: Schema.Number.check(Schema.isInt32()),
  orderId: Schema.String,
  profileId: Schema.String,
  used: Schema.Boolean,
})
  .annotate({
    jsonSchemaExamples: [
      {
        accountId: 'ffffffff-gggg-hhhh-iiii-jjjjjjjjjjjj',
        calculatorIds: ['discount_basetestqa_1'],
        coupon: 'cupom',
        itemsCount: 4,
        orderId: 'vbbbbbb-1',
        profileId: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
        used: true,
      },
    ],
  })
  .annotate({ identifier: 'UsagenotificationRequest' })

export type UsagenotificationRequest = Schema.Schema.Type<typeof UsagenotificationRequestSchema>

export const ZipCodeRangeSchema = Schema.Struct({ inclusive: Schema.Boolean })
  .annotate({ jsonSchemaExamples: [{ inclusive: true }] })
  .annotate({ identifier: 'ZipCodeRange' })

export type ZipCodeRange = Schema.Schema.Type<typeof ZipCodeRangeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
