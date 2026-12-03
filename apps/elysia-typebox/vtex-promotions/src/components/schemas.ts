import { t } from 'elysia'

export const ParamSchema = t.Object(
  { name: t.String(), value: t.String() },
  { example: { name: 'Seller@CatalogSystem', value: '1' }, title: 'Param' },
)

export const ItemSchema = t.Object(
  {
    id: t.String(),
    index: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    isGift: t.Boolean(),
    logisticsInfos: t.Array(t.String(), { description: '' }),
    measurementUnit: t.String(),
    params: t.Array(ParamSchema, { description: '' }),
    priceSheet: t.Array(t.String(), { description: '' }),
    priceTags: t.Array(t.String(), { description: '' }),
    productSpecifications: t.Array(t.String(), { description: '' }),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sellerId: t.String(),
    unitMultiplier: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Item',
  },
)

export const CalculatediscountsandtaxesBundlesRequestSchema = t.Object(
  {
    isShoppingCart: t.Boolean(),
    items: t.Array(ItemSchema, { description: '' }),
    origin: t.String(),
    params: t.Array(ParamSchema, { description: '' }),
    profileId: t.String(),
    salesChannel: t.String(),
  },
  {
    example: {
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
    title: 'Calculatediscountsandtaxes(Bundles)Request',
  },
)

export const GetPromotionsSchema = t.Array(
  t.Object(
    {
      Campaigns: t.Optional(
        t.Array(
          t.String({ example: 'Campaign Audience example', description: 'Campaign Audience.' }),
          { description: 'Array with campaign audiences that activate this promotion.' },
        ),
      ),
      activateGiftsMultiplier: t.Optional(
        t.Boolean({
          example: false,
          description: 'If set as `true`, it activates gifts Multiplier.',
        }),
      ),
      areSalesChannelIdsExclusive: t.Optional(
        t.Boolean({
          description:
            'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
        }),
      ),
      beginDate: t.Optional(t.String({ description: 'Promotion Begin Date (UTC).' })),
      description: t.Optional(t.String({ description: 'Promotion internal description.' })),
      endDate: t.Optional(t.String({ description: 'Promotion End Date (UTC).' })),
      hasMaxPricePerItem: t.Optional(
        t.Boolean({ description: 'Defines if there is a maximum price per item.' }),
      ),
      idCalculatorConfiguration: t.Optional(t.String({ description: 'Promotion ID.' })),
      idsSalesChannel: t.Optional(
        t.Array(t.String({ description: 'Trade Policy ID.' }), {
          description: 'List of Trade Policies that activate this promotion.',
        }),
      ),
      isActive: t.Optional(
        t.Boolean({
          description:
            'If set as `true` the promotion is activated. If set as `false` the promotion is deactivated.',
        }),
      ),
      isArchived: t.Optional(
        t.Boolean({
          description:
            'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
        }),
      ),
      isTax: t.Optional(t.Boolean({ description: 'Defines if it is a tax.' })),
      lastModifiedUtc: t.Optional(
        t.String({ description: 'Date and time when the promotion was last modified (UTC).' }),
      ),
      maxUsage: t.Optional(
        t.Number({ description: 'Defines how many times the promotion can be used.' }),
      ),
      name: t.Optional(t.String({ description: 'Promotion Name.' })),
      percentualTax: t.Optional(t.Number({ description: 'Percentual tax applied.' })),
      scope: t.Optional(
        t.Object(
          {
            allCatalog: t.Optional(
              t.Boolean({
                example: false,
                description:
                  'Determines if the promotion applies to all products in the Catalog (`true`) or not (`false`).',
              }),
            ),
            brands: t.Optional(
              t.Number({
                example: 1,
                description: 'Quantity of brands which activate or deactivate the promotion.',
              }),
            ),
            brandsAreInclusive: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
              }),
            ),
            categories: t.Optional(
              t.Number({
                example: 1,
                description: 'Quantity of categories which activate or deactivate the promotion.',
              }),
            ),
            categoriesAreInclusive: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
              }),
            ),
            collections: t.Optional(
              t.Number({
                example: 1,
                description: 'Quantity of collections which activate or deactivate the promotion.',
              }),
            ),
            collectionsAreInclusive: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
              }),
            ),
            products: t.Optional(
              t.Number({
                example: 1,
                description: 'Quantity of products which activate or deactivate the promotion.',
              }),
            ),
            productsAreInclusive: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
              }),
            ),
            sellers: t.Optional(
              t.Number({
                example: 0,
                description: 'Quantity of sellers which activate or deactivate the promotion.',
              }),
            ),
            sellersAreInclusive: t.Optional(
              t.Boolean({
                example: false,
                description:
                  'If set to `true`, this promotion will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
              }),
            ),
            skus: t.Optional(
              t.Number({
                example: 1,
                description: 'Quantity of SKUs which activate or deactivate the promotion.',
              }),
            ),
            skusAreInclusive: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
              }),
            ),
          },
          { description: 'Scope of the promotion.' },
        ),
      ),
      status: t.Optional(t.String({ description: 'Status of the promotion.' })),
      type: t.Optional(t.String({ title: 'type', description: 'Defines the type of promotion.' })),
      utmCampain: t.Optional(t.String({ description: 'utmCampaign code.' })),
      utmSource: t.Optional(t.String({ description: 'utmSource code.' })),
      utmiCampaign: t.Optional(t.String({ description: 'utmiCampaign code.' })),
    },
    { description: 'Object with information about a promotion.' },
  ),
  { title: 'items', description: 'Array with promotions.' },
)

export const GetTaxesSchema = t.Array(
  t.Object(
    {
      Campaigns: t.Optional(
        t.Array(
          t.String({ example: 'Campaign Audience example', description: 'Campaign Audience.' }),
          { description: 'Array with campaign audiences that activate this tax.' },
        ),
      ),
      activateGiftsMultiplier: t.Optional(
        t.Boolean({
          example: false,
          description: 'If set as `true`, it activates gifts Multiplier.',
        }),
      ),
      areSalesChannelIdsExclusive: t.Optional(
        t.Boolean({
          description:
            'If set to `false`, this tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this tax not to be applied.',
        }),
      ),
      beginDate: t.Optional(t.String({ description: 'Tax start date (UTC).' })),
      description: t.Optional(t.String({ description: 'Tax internal description.' })),
      endDate: t.Optional(t.String({ description: 'Tax end date (UTC).' })),
      hasMaxPricePerItem: t.Optional(
        t.Boolean({ description: 'Defines if there is a maximum price per item.' }),
      ),
      idCalculatorConfiguration: t.Optional(t.String({ description: 'Tax ID.' })),
      idsSalesChannel: t.Optional(
        t.Array(t.String({ description: 'Trade Policy ID.' }), {
          description: 'List of Trade Policies that activate this tax.',
        }),
      ),
      isActive: t.Optional(
        t.Boolean({
          description:
            'If set as `true` the tax is activated. If set as `false` the tax is deactivated.',
        }),
      ),
      isArchived: t.Optional(
        t.Boolean({
          description:
            'If set as `true` the tax is archived. If set as `false` the tax is not archived.',
        }),
      ),
      isTax: t.Optional(t.Boolean({ description: 'Defines if it is a tax.' })),
      lastModifiedUtc: t.Optional(
        t.String({ description: 'Date and time when the tax was last modified (UTC).' }),
      ),
      maxUsage: t.Optional(
        t.Number({ description: 'Defines how many times the tax can be used.' }),
      ),
      name: t.Optional(t.String({ description: 'Tax name.' })),
      percentualTax: t.Optional(t.Number({ description: 'Percentual tax applied.' })),
      scope: t.Optional(
        t.Object(
          {
            allCatalog: t.Optional(
              t.Boolean({
                example: false,
                description:
                  'Determines if the tax applies to all products in the Catalog (`true`) or not (`false`).',
              }),
            ),
            brands: t.Optional(
              t.Number({
                example: 1,
                description: 'Quantity of brands which activate or deactivate the tax.',
              }),
            ),
            brandsAreInclusive: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If set to `true`, this tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this tax not to be applied.',
              }),
            ),
            categories: t.Optional(
              t.Number({
                example: 1,
                description: 'Quantity of categories which activate or deactivate the tax.',
              }),
            ),
            categoriesAreInclusive: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If set to `true`, this tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this tax not to be applied.',
              }),
            ),
            collections: t.Optional(
              t.Number({
                example: 1,
                description: 'Quantity of collections which activate or deactivate the tax.',
              }),
            ),
            collectionsAreInclusive: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If set to `true`, this tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this tax not to be applied.',
              }),
            ),
            products: t.Optional(
              t.Number({
                example: 1,
                description: 'Quantity of products which activate or deactivate the tax.',
              }),
            ),
            productsAreInclusive: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If set to `true`, this tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this tax not to be applied.',
              }),
            ),
            sellers: t.Optional(
              t.Number({
                example: 0,
                description: 'Quantity of sellers which activate or deactivate the tax.',
              }),
            ),
            sellersAreInclusive: t.Optional(
              t.Boolean({
                example: false,
                description:
                  'If set to `true`, this tax will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this tax not to be applied.',
              }),
            ),
            skus: t.Optional(
              t.Number({
                example: 1,
                description: 'Quantity of SKUs which activate or deactivate the tax.',
              }),
            ),
            skusAreInclusive: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If set to `true`, this tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this tax not to be applied.',
              }),
            ),
          },
          { description: 'Scope of the tax.' },
        ),
      ),
      status: t.Optional(t.String({ description: 'Status of the tax.' })),
      type: t.Optional(t.String({ title: 'type', description: 'Defines the type of tax.' })),
      utmCampain: t.Optional(t.String({ description: 'utmCampaign code.' })),
      utmSource: t.Optional(t.String({ description: 'utmSource code.' })),
      utmiCampaign: t.Optional(t.String({ description: 'utmiCampaign code.' })),
    },
    { description: 'Object with information about a tax.' },
  ),
  { title: 'items', description: 'Array with taxes.' },
)

export const PricebycontextRequestSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    itemId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    salesChannel: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sellerId: t.String(),
    validFrom: t.String(),
    validTo: t.String(),
  },
  {
    example: {
      id: 6324,
      itemId: 2390148,
      salesChannel: 1,
      sellerId: '1',
      validFrom: '1900-01-01T00:00:00',
      validTo: '4000-01-01T00:00:00',
    },
    title: 'PricebycontextRequest',
  },
)

export const SavepriceRequestSchema = t.Object(
  {
    itemId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    listPrice: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    salesChannel: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sellerId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    validFrom: t.String(),
    validTo: t.String(),
  },
  {
    example: {
      itemId: 2390148,
      listPrice: 1,
      price: 1,
      salesChannel: 1,
      sellerId: 1,
      validFrom: '2016-01-01T02:00:00Z',
      validTo: '2017-01-01T02:00:00Z',
    },
    title: 'SavepriceRequest',
  },
)

export const UsagenotificationRequestSchema = t.Object(
  {
    accountId: t.String(),
    calculatorIds: t.Array(t.String(), { description: '' }),
    coupon: t.String(),
    itemsCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    orderId: t.String(),
    profileId: t.String(),
    used: t.Boolean(),
  },
  {
    example: {
      accountId: 'ffffffff-gggg-hhhh-iiii-jjjjjjjjjjjj',
      calculatorIds: ['discount_basetestqa_1'],
      coupon: 'cupom',
      itemsCount: 4,
      orderId: 'vbbbbbb-1',
      profileId: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
      used: true,
    },
    title: 'UsagenotificationRequest',
  },
)

export const ZipCodeRangeSchema = t.Object(
  { inclusive: t.Boolean() },
  { example: { inclusive: true }, title: 'ZipCodeRange' },
)
