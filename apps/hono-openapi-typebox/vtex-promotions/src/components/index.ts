import { Type, type Static } from 'typebox'

export const ParamSchema = Type.Object(
  { name: Type.String(), value: Type.String() },
  { ref: 'Param', examples: [{ name: 'Seller@CatalogSystem', value: '1' }] },
)

export type Param = Static<typeof ParamSchema>

export const ItemSchema = Type.Object(
  {
    id: Type.String(),
    index: Type.Integer(),
    isGift: Type.Boolean(),
    logisticsInfos: Type.Array(Type.String(), { description: '' }),
    measurementUnit: Type.String(),
    params: Type.Array(ParamSchema, { description: '' }),
    priceSheet: Type.Array(Type.String(), { description: '' }),
    priceTags: Type.Array(Type.String(), { description: '' }),
    productSpecifications: Type.Array(Type.String(), { description: '' }),
    quantity: Type.Integer(),
    sellerId: Type.String(),
    unitMultiplier: Type.Integer(),
  },
  {
    ref: 'Item',
    examples: [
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
  },
)

export type Item = Static<typeof ItemSchema>

export const CalculatediscountsandtaxesBundlesRequestSchema = Type.Object(
  {
    isShoppingCart: Type.Boolean(),
    items: Type.Array(ItemSchema, { description: '' }),
    origin: Type.String(),
    params: Type.Array(ParamSchema, { description: '' }),
    profileId: Type.String(),
    salesChannel: Type.String(),
  },
  {
    ref: 'Calculatediscountsandtaxes_Bundles_Request',
    examples: [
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
  },
)

export type CalculatediscountsandtaxesBundlesRequest = Static<
  typeof CalculatediscountsandtaxesBundlesRequestSchema
>

export const GetPromotionsSchema = Type.Array(
  Type.Object(
    {
      Campaigns: Type.Optional(
        Type.Array(
          Type.String({
            description: 'Campaign Audience.',
            examples: ['Campaign Audience example'],
          }),
          { description: 'Array with campaign audiences that activate this promotion.' },
        ),
      ),
      activateGiftsMultiplier: Type.Optional(
        Type.Boolean({
          description: 'If set as `true`, it activates gifts Multiplier.',
          examples: [false],
        }),
      ),
      areSalesChannelIdsExclusive: Type.Optional(
        Type.Boolean({
          description:
            'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
        }),
      ),
      beginDate: Type.Optional(Type.String({ description: 'Promotion Begin Date (UTC).' })),
      description: Type.Optional(Type.String({ description: 'Promotion internal description.' })),
      endDate: Type.Optional(Type.String({ description: 'Promotion End Date (UTC).' })),
      hasMaxPricePerItem: Type.Optional(
        Type.Boolean({ description: 'Defines if there is a maximum price per item.' }),
      ),
      idCalculatorConfiguration: Type.Optional(Type.String({ description: 'Promotion ID.' })),
      idsSalesChannel: Type.Optional(
        Type.Array(Type.String({ description: 'Trade Policy ID.' }), {
          description: 'List of Trade Policies that activate this promotion.',
        }),
      ),
      isActive: Type.Optional(
        Type.Boolean({
          description:
            'If set as `true` the promotion is activated. If set as `false` the promotion is deactivated.',
        }),
      ),
      isArchived: Type.Optional(
        Type.Boolean({
          description:
            'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
        }),
      ),
      isTax: Type.Optional(Type.Boolean({ description: 'Defines if it is a tax.' })),
      lastModifiedUtc: Type.Optional(
        Type.String({ description: 'Date and time when the promotion was last modified (UTC).' }),
      ),
      maxUsage: Type.Optional(
        Type.Number({ description: 'Defines how many times the promotion can be used.' }),
      ),
      name: Type.Optional(Type.String({ description: 'Promotion Name.' })),
      percentualTax: Type.Optional(Type.Number({ description: 'Percentual tax applied.' })),
      scope: Type.Optional(
        Type.Object(
          {
            allCatalog: Type.Optional(
              Type.Boolean({
                description:
                  'Determines if the promotion applies to all products in the Catalog (`true`) or not (`false`).',
                examples: [false],
              }),
            ),
            brands: Type.Optional(
              Type.Number({
                description: 'Quantity of brands which activate or deactivate the promotion.',
                examples: [1],
              }),
            ),
            brandsAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
                examples: [true],
              }),
            ),
            categories: Type.Optional(
              Type.Number({
                description: 'Quantity of categories which activate or deactivate the promotion.',
                examples: [1],
              }),
            ),
            categoriesAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
                examples: [true],
              }),
            ),
            collections: Type.Optional(
              Type.Number({
                description: 'Quantity of collections which activate or deactivate the promotion.',
                examples: [1],
              }),
            ),
            collectionsAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
                examples: [true],
              }),
            ),
            products: Type.Optional(
              Type.Number({
                description: 'Quantity of products which activate or deactivate the promotion.',
                examples: [1],
              }),
            ),
            productsAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
                examples: [true],
              }),
            ),
            sellers: Type.Optional(
              Type.Number({
                description: 'Quantity of sellers which activate or deactivate the promotion.',
                examples: [0],
              }),
            ),
            sellersAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this promotion will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
                examples: [false],
              }),
            ),
            skus: Type.Optional(
              Type.Number({
                description: 'Quantity of SKUs which activate or deactivate the promotion.',
                examples: [1],
              }),
            ),
            skusAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                examples: [true],
              }),
            ),
          },
          { description: 'Scope of the promotion.' },
        ),
      ),
      status: Type.Optional(Type.String({ description: 'Status of the promotion.' })),
      type: Type.Optional(Type.String({ description: 'Defines the type of promotion.' })),
      utmCampain: Type.Optional(Type.String({ description: 'utmCampaign code.' })),
      utmSource: Type.Optional(Type.String({ description: 'utmSource code.' })),
      utmiCampaign: Type.Optional(Type.String({ description: 'utmiCampaign code.' })),
    },
    { description: 'Object with information about a promotion.' },
  ),
  { ref: 'GetPromotions', description: 'Array with promotions.' },
)

export type GetPromotions = Static<typeof GetPromotionsSchema>

export const GetTaxesSchema = Type.Array(
  Type.Object(
    {
      Campaigns: Type.Optional(
        Type.Array(
          Type.String({
            description: 'Campaign Audience.',
            examples: ['Campaign Audience example'],
          }),
          { description: 'Array with campaign audiences that activate this tax.' },
        ),
      ),
      activateGiftsMultiplier: Type.Optional(
        Type.Boolean({
          description: 'If set as `true`, it activates gifts Multiplier.',
          examples: [false],
        }),
      ),
      areSalesChannelIdsExclusive: Type.Optional(
        Type.Boolean({
          description:
            'If set to `false`, this tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this tax not to be applied.',
        }),
      ),
      beginDate: Type.Optional(Type.String({ description: 'Tax start date (UTC).' })),
      description: Type.Optional(Type.String({ description: 'Tax internal description.' })),
      endDate: Type.Optional(Type.String({ description: 'Tax end date (UTC).' })),
      hasMaxPricePerItem: Type.Optional(
        Type.Boolean({ description: 'Defines if there is a maximum price per item.' }),
      ),
      idCalculatorConfiguration: Type.Optional(Type.String({ description: 'Tax ID.' })),
      idsSalesChannel: Type.Optional(
        Type.Array(Type.String({ description: 'Trade Policy ID.' }), {
          description: 'List of Trade Policies that activate this tax.',
        }),
      ),
      isActive: Type.Optional(
        Type.Boolean({
          description:
            'If set as `true` the tax is activated. If set as `false` the tax is deactivated.',
        }),
      ),
      isArchived: Type.Optional(
        Type.Boolean({
          description:
            'If set as `true` the tax is archived. If set as `false` the tax is not archived.',
        }),
      ),
      isTax: Type.Optional(Type.Boolean({ description: 'Defines if it is a tax.' })),
      lastModifiedUtc: Type.Optional(
        Type.String({ description: 'Date and time when the tax was last modified (UTC).' }),
      ),
      maxUsage: Type.Optional(
        Type.Number({ description: 'Defines how many times the tax can be used.' }),
      ),
      name: Type.Optional(Type.String({ description: 'Tax name.' })),
      percentualTax: Type.Optional(Type.Number({ description: 'Percentual tax applied.' })),
      scope: Type.Optional(
        Type.Object(
          {
            allCatalog: Type.Optional(
              Type.Boolean({
                description:
                  'Determines if the tax applies to all products in the Catalog (`true`) or not (`false`).',
                examples: [false],
              }),
            ),
            brands: Type.Optional(
              Type.Number({
                description: 'Quantity of brands which activate or deactivate the tax.',
                examples: [1],
              }),
            ),
            brandsAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this tax not to be applied.',
                examples: [true],
              }),
            ),
            categories: Type.Optional(
              Type.Number({
                description: 'Quantity of categories which activate or deactivate the tax.',
                examples: [1],
              }),
            ),
            categoriesAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this tax not to be applied.',
                examples: [true],
              }),
            ),
            collections: Type.Optional(
              Type.Number({
                description: 'Quantity of collections which activate or deactivate the tax.',
                examples: [1],
              }),
            ),
            collectionsAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this tax not to be applied.',
                examples: [true],
              }),
            ),
            products: Type.Optional(
              Type.Number({
                description: 'Quantity of products which activate or deactivate the tax.',
                examples: [1],
              }),
            ),
            productsAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this tax not to be applied.',
                examples: [true],
              }),
            ),
            sellers: Type.Optional(
              Type.Number({
                description: 'Quantity of sellers which activate or deactivate the tax.',
                examples: [0],
              }),
            ),
            sellersAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this tax will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this tax not to be applied.',
                examples: [false],
              }),
            ),
            skus: Type.Optional(
              Type.Number({
                description: 'Quantity of SKUs which activate or deactivate the tax.',
                examples: [1],
              }),
            ),
            skusAreInclusive: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, this tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this tax not to be applied.',
                examples: [true],
              }),
            ),
          },
          { description: 'Scope of the tax.' },
        ),
      ),
      status: Type.Optional(Type.String({ description: 'Status of the tax.' })),
      type: Type.Optional(Type.String({ description: 'Defines the type of tax.' })),
      utmCampain: Type.Optional(Type.String({ description: 'utmCampaign code.' })),
      utmSource: Type.Optional(Type.String({ description: 'utmSource code.' })),
      utmiCampaign: Type.Optional(Type.String({ description: 'utmiCampaign code.' })),
    },
    { description: 'Object with information about a tax.' },
  ),
  { ref: 'GetTaxes', description: 'Array with taxes.' },
)

export type GetTaxes = Static<typeof GetTaxesSchema>

export const PricebycontextRequestSchema = Type.Object(
  {
    id: Type.Integer(),
    itemId: Type.Integer(),
    salesChannel: Type.Integer(),
    sellerId: Type.String(),
    validFrom: Type.String(),
    validTo: Type.String(),
  },
  {
    ref: 'PricebycontextRequest',
    examples: [
      {
        id: 6324,
        itemId: 2390148,
        salesChannel: 1,
        sellerId: '1',
        validFrom: '1900-01-01T00:00:00',
        validTo: '4000-01-01T00:00:00',
      },
    ],
  },
)

export type PricebycontextRequest = Static<typeof PricebycontextRequestSchema>

export const SavepriceRequestSchema = Type.Object(
  {
    itemId: Type.Integer(),
    listPrice: Type.Integer(),
    price: Type.Integer(),
    salesChannel: Type.Integer(),
    sellerId: Type.Integer(),
    validFrom: Type.String(),
    validTo: Type.String(),
  },
  {
    ref: 'SavepriceRequest',
    examples: [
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
  },
)

export type SavepriceRequest = Static<typeof SavepriceRequestSchema>

export const UsagenotificationRequestSchema = Type.Object(
  {
    accountId: Type.String(),
    calculatorIds: Type.Array(Type.String(), { description: '' }),
    coupon: Type.String(),
    itemsCount: Type.Integer(),
    orderId: Type.String(),
    profileId: Type.String(),
    used: Type.Boolean(),
  },
  {
    ref: 'UsagenotificationRequest',
    examples: [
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
  },
)

export type UsagenotificationRequest = Static<typeof UsagenotificationRequestSchema>

export const ZipCodeRangeSchema = Type.Object(
  { inclusive: Type.Boolean() },
  { ref: 'ZipCodeRange', examples: [{ inclusive: true }] },
)

export type ZipCodeRange = Static<typeof ZipCodeRangeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
