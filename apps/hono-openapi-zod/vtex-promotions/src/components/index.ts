import * as z from 'zod'

export const ParamSchema = z
  .object({ name: z.string(), value: z.string() })
  .meta({ examples: [{ name: 'Seller@CatalogSystem', value: '1' }] })
  .meta({ ref: 'Param' })

export type Param = z.infer<typeof ParamSchema>

export const ItemSchema = z
  .object({
    id: z.string(),
    index: z.int32(),
    isGift: z.boolean(),
    logisticsInfos: z.array(z.string()).meta({ description: '' }),
    measurementUnit: z.string(),
    params: z.array(ParamSchema).meta({ description: '' }),
    priceSheet: z.array(z.string()).meta({ description: '' }),
    priceTags: z.array(z.string()).meta({ description: '' }),
    productSpecifications: z.array(z.string()).meta({ description: '' }),
    quantity: z.int32(),
    sellerId: z.string(),
    unitMultiplier: z.int32(),
  })
  .meta({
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
  })
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const CalculatediscountsandtaxesBundlesRequestSchema = z
  .object({
    isShoppingCart: z.boolean(),
    items: z.array(ItemSchema).meta({ description: '' }),
    origin: z.string(),
    params: z.array(ParamSchema).meta({ description: '' }),
    profileId: z.string(),
    salesChannel: z.string(),
  })
  .meta({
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
  })
  .meta({ ref: 'Calculatediscountsandtaxes_Bundles_Request' })

export type CalculatediscountsandtaxesBundlesRequest = z.infer<
  typeof CalculatediscountsandtaxesBundlesRequestSchema
>

export const GetPromotionsSchema = z
  .array(
    z
      .object({
        Campaigns: z
          .array(
            z
              .string()
              .meta({ description: 'Campaign Audience.', examples: ['Campaign Audience example'] }),
          )
          .meta({ description: 'Array with campaign audiences that activate this promotion.' })
          .exactOptional(),
        activateGiftsMultiplier: z
          .boolean()
          .meta({
            description: 'If set as `true`, it activates gifts Multiplier.',
            examples: [false],
          })
          .exactOptional(),
        areSalesChannelIdsExclusive: z
          .boolean()
          .meta({
            description:
              'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
          })
          .exactOptional(),
        beginDate: z.string().meta({ description: 'Promotion Begin Date (UTC).' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Promotion internal description.' })
          .exactOptional(),
        endDate: z.string().meta({ description: 'Promotion End Date (UTC).' }).exactOptional(),
        hasMaxPricePerItem: z
          .boolean()
          .meta({ description: 'Defines if there is a maximum price per item.' })
          .exactOptional(),
        idCalculatorConfiguration: z
          .string()
          .meta({ description: 'Promotion ID.' })
          .exactOptional(),
        idsSalesChannel: z
          .array(z.string().meta({ description: 'Trade Policy ID.' }))
          .meta({ description: 'List of Trade Policies that activate this promotion.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description:
              'If set as `true` the promotion is activated. If set as `false` the promotion is deactivated.',
          })
          .exactOptional(),
        isArchived: z
          .boolean()
          .meta({
            description:
              'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
          })
          .exactOptional(),
        isTax: z.boolean().meta({ description: 'Defines if it is a tax.' }).exactOptional(),
        lastModifiedUtc: z
          .string()
          .meta({ description: 'Date and time when the promotion was last modified (UTC).' })
          .exactOptional(),
        maxUsage: z
          .number()
          .meta({ description: 'Defines how many times the promotion can be used.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Promotion Name.' }).exactOptional(),
        percentualTax: z.number().meta({ description: 'Percentual tax applied.' }).exactOptional(),
        scope: z
          .object({
            allCatalog: z
              .boolean()
              .meta({
                description:
                  'Determines if the promotion applies to all products in the Catalog (`true`) or not (`false`).',
                examples: [false],
              })
              .exactOptional(),
            brands: z
              .number()
              .meta({
                description: 'Quantity of brands which activate or deactivate the promotion.',
                examples: [1],
              })
              .exactOptional(),
            brandsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            categories: z
              .number()
              .meta({
                description: 'Quantity of categories which activate or deactivate the promotion.',
                examples: [1],
              })
              .exactOptional(),
            categoriesAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            collections: z
              .number()
              .meta({
                description: 'Quantity of collections which activate or deactivate the promotion.',
                examples: [1],
              })
              .exactOptional(),
            collectionsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            products: z
              .number()
              .meta({
                description: 'Quantity of products which activate or deactivate the promotion.',
                examples: [1],
              })
              .exactOptional(),
            productsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            sellers: z
              .number()
              .meta({
                description: 'Quantity of sellers which activate or deactivate the promotion.',
                examples: [0],
              })
              .exactOptional(),
            sellersAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this promotion will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
                examples: [false],
              })
              .exactOptional(),
            skus: z
              .number()
              .meta({
                description: 'Quantity of SKUs which activate or deactivate the promotion.',
                examples: [1],
              })
              .exactOptional(),
            skusAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({ description: 'Scope of the promotion.' })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of the promotion.' }).exactOptional(),
        type: z.string().meta({ description: 'Defines the type of promotion.' }).exactOptional(),
        utmCampain: z.string().meta({ description: 'utmCampaign code.' }).exactOptional(),
        utmSource: z.string().meta({ description: 'utmSource code.' }).exactOptional(),
        utmiCampaign: z.string().meta({ description: 'utmiCampaign code.' }).exactOptional(),
      })
      .meta({ description: 'Object with information about a promotion.' }),
  )
  .meta({ description: 'Array with promotions.' })
  .meta({ ref: 'GetPromotions' })

export type GetPromotions = z.infer<typeof GetPromotionsSchema>

export const GetTaxesSchema = z
  .array(
    z
      .object({
        Campaigns: z
          .array(
            z
              .string()
              .meta({ description: 'Campaign Audience.', examples: ['Campaign Audience example'] }),
          )
          .meta({ description: 'Array with campaign audiences that activate this tax.' })
          .exactOptional(),
        activateGiftsMultiplier: z
          .boolean()
          .meta({
            description: 'If set as `true`, it activates gifts Multiplier.',
            examples: [false],
          })
          .exactOptional(),
        areSalesChannelIdsExclusive: z
          .boolean()
          .meta({
            description:
              'If set to `false`, this tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this tax not to be applied.',
          })
          .exactOptional(),
        beginDate: z.string().meta({ description: 'Tax start date (UTC).' }).exactOptional(),
        description: z.string().meta({ description: 'Tax internal description.' }).exactOptional(),
        endDate: z.string().meta({ description: 'Tax end date (UTC).' }).exactOptional(),
        hasMaxPricePerItem: z
          .boolean()
          .meta({ description: 'Defines if there is a maximum price per item.' })
          .exactOptional(),
        idCalculatorConfiguration: z.string().meta({ description: 'Tax ID.' }).exactOptional(),
        idsSalesChannel: z
          .array(z.string().meta({ description: 'Trade Policy ID.' }))
          .meta({ description: 'List of Trade Policies that activate this tax.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description:
              'If set as `true` the tax is activated. If set as `false` the tax is deactivated.',
          })
          .exactOptional(),
        isArchived: z
          .boolean()
          .meta({
            description:
              'If set as `true` the tax is archived. If set as `false` the tax is not archived.',
          })
          .exactOptional(),
        isTax: z.boolean().meta({ description: 'Defines if it is a tax.' }).exactOptional(),
        lastModifiedUtc: z
          .string()
          .meta({ description: 'Date and time when the tax was last modified (UTC).' })
          .exactOptional(),
        maxUsage: z
          .number()
          .meta({ description: 'Defines how many times the tax can be used.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Tax name.' }).exactOptional(),
        percentualTax: z.number().meta({ description: 'Percentual tax applied.' }).exactOptional(),
        scope: z
          .object({
            allCatalog: z
              .boolean()
              .meta({
                description:
                  'Determines if the tax applies to all products in the Catalog (`true`) or not (`false`).',
                examples: [false],
              })
              .exactOptional(),
            brands: z
              .number()
              .meta({
                description: 'Quantity of brands which activate or deactivate the tax.',
                examples: [1],
              })
              .exactOptional(),
            brandsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this tax not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            categories: z
              .number()
              .meta({
                description: 'Quantity of categories which activate or deactivate the tax.',
                examples: [1],
              })
              .exactOptional(),
            categoriesAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this tax not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            collections: z
              .number()
              .meta({
                description: 'Quantity of collections which activate or deactivate the tax.',
                examples: [1],
              })
              .exactOptional(),
            collectionsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this tax not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            products: z
              .number()
              .meta({
                description: 'Quantity of products which activate or deactivate the tax.',
                examples: [1],
              })
              .exactOptional(),
            productsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this tax not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            sellers: z
              .number()
              .meta({
                description: 'Quantity of sellers which activate or deactivate the tax.',
                examples: [0],
              })
              .exactOptional(),
            sellersAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this tax will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this tax not to be applied.',
                examples: [false],
              })
              .exactOptional(),
            skus: z
              .number()
              .meta({
                description: 'Quantity of SKUs which activate or deactivate the tax.',
                examples: [1],
              })
              .exactOptional(),
            skusAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this tax not to be applied.',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({ description: 'Scope of the tax.' })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of the tax.' }).exactOptional(),
        type: z.string().meta({ description: 'Defines the type of tax.' }).exactOptional(),
        utmCampain: z.string().meta({ description: 'utmCampaign code.' }).exactOptional(),
        utmSource: z.string().meta({ description: 'utmSource code.' }).exactOptional(),
        utmiCampaign: z.string().meta({ description: 'utmiCampaign code.' }).exactOptional(),
      })
      .meta({ description: 'Object with information about a tax.' }),
  )
  .meta({ description: 'Array with taxes.' })
  .meta({ ref: 'GetTaxes' })

export type GetTaxes = z.infer<typeof GetTaxesSchema>

export const PricebycontextRequestSchema = z
  .object({
    id: z.int32(),
    itemId: z.int32(),
    salesChannel: z.int32(),
    sellerId: z.string(),
    validFrom: z.string(),
    validTo: z.string(),
  })
  .meta({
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
  })
  .meta({ ref: 'PricebycontextRequest' })

export type PricebycontextRequest = z.infer<typeof PricebycontextRequestSchema>

export const SavepriceRequestSchema = z
  .object({
    itemId: z.int32(),
    listPrice: z.int32(),
    price: z.int32(),
    salesChannel: z.int32(),
    sellerId: z.int32(),
    validFrom: z.string(),
    validTo: z.string(),
  })
  .meta({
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
  })
  .meta({ ref: 'SavepriceRequest' })

export type SavepriceRequest = z.infer<typeof SavepriceRequestSchema>

export const UsagenotificationRequestSchema = z
  .object({
    accountId: z.string(),
    calculatorIds: z.array(z.string()).meta({ description: '' }),
    coupon: z.string(),
    itemsCount: z.int32(),
    orderId: z.string(),
    profileId: z.string(),
    used: z.boolean(),
  })
  .meta({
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
  })
  .meta({ ref: 'UsagenotificationRequest' })

export type UsagenotificationRequest = z.infer<typeof UsagenotificationRequestSchema>

export const ZipCodeRangeSchema = z
  .object({ inclusive: z.boolean() })
  .meta({ examples: [{ inclusive: true }] })
  .meta({ ref: 'ZipCodeRange' })

export type ZipCodeRange = z.infer<typeof ZipCodeRangeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
