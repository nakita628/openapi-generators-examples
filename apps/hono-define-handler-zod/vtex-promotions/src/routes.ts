import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ParamSchema = z
  .object({ name: z.string(), value: z.string() })
  .meta({ examples: [{ name: 'Seller@CatalogSystem', value: '1' }] })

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

export type UsagenotificationRequest = z.infer<typeof UsagenotificationRequestSchema>

export const ZipCodeRangeSchema = z
  .object({ inclusive: z.boolean() })
  .meta({ examples: [{ inclusive: true }] })

export type ZipCodeRange = z.infer<typeof ZipCodeRangeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiRnbPubNotificationsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: UsagenotificationRequestSchema,
})

export const getApiRnbPvtArchiveBenefitsCalculatorConfigurationHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({ items: GetPromotionsSchema.exactOptional() })
    .meta({ description: 'Response object.' }),
})

export const postApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationHandler =
  defineHandler({
    param: z.object({
      idCalculatorConfiguration: z
        .string()
        .meta({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  })

export const getApiRnbPvtArchiveCouponCouponCodeHandler = defineHandler({
  param: z.object({ couponCode: z.string().meta({ examples: ['promo10'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
    expirationIntervalPerUse: z
      .string()
      .meta({ description: 'Coupon expiration interval per use.' })
      .exactOptional(),
    isArchived: z
      .boolean()
      .meta({ description: 'Defines if the coupon is archived (`true`) or not (`false`).' })
      .exactOptional(),
    lastModifiedUtc: z
      .string()
      .meta({ description: 'Date and time of the last update of the coupon in UTC format.' })
      .exactOptional(),
    maxItemsPerClient: z
      .int()
      .meta({ description: 'Maximum items per client that the coupon can be applied.' })
      .exactOptional(),
    utmCampaign: z.string().meta({ description: 'UTM campaign code.' }).exactOptional(),
    utmSource: z.string().meta({ description: 'UTM source code.' }).exactOptional(),
  }),
})

export const postApiRnbPvtArchiveCouponCouponCodeHandler = defineHandler({
  param: z.object({ couponCode: z.string().meta({ examples: ['test'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.string().meta({ description: 'Coupon code of the archived coupon.' }),
})

export const getApiRnbPvtArchiveTaxesCalculatorConfigurationHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({ items: GetTaxesSchema.exactOptional() })
    .meta({ description: 'Response object.' }),
})

export const getApiRnbPvtBenefitsCalculatorconfigurationHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    archivedItems: z
      .array(z.string().meta({ description: 'Archived item.' }))
      .meta({ description: 'Archived items.' })
      .exactOptional(),
    disabledItems: z.array(z.any()).meta({ description: 'Disabled items.' }).exactOptional(),
    items: GetPromotionsSchema.exactOptional(),
    limitConfiguration: z
      .object({
        activesCount: z.int().meta({ description: 'Actives count.' }).exactOptional(),
        limit: z.int().meta({ description: 'Limit.' }).exactOptional(),
      })
      .meta({ description: 'Limit configuration.' })
      .exactOptional(),
    limitConfigurationMaxPrice: z
      .object({
        activesCount: z.int().meta({ description: 'Actives count.' }).exactOptional(),
        limit: z.int().meta({ description: 'Limit.' }).exactOptional(),
      })
      .meta({ description: 'Limit configuration max price.' })
      .exactOptional(),
  }),
})

export const postApiRnbPvtCalculatorconfigurationHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    absoluteShippingDiscountValue: z
      .number()
      .meta({ description: 'Maximum shipping value.', examples: [0] })
      .exactOptional(),
    accumulateWithManualPrice: z
      .boolean()
      .meta({
        description:
          'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
        examples: [false],
      })
      .exactOptional(),
    activateGiftsMultiplier: z
      .boolean()
      .meta({ description: 'If set as `true`, it activates gifts Multiplier.', examples: [false] })
      .exactOptional(),
    activeDaysOfWeek: z
      .array(
        z
          .string()
          .meta({
            description: 'Day of the week that the Promotion or Tax will be valid.',
            examples: ['Monday'],
          }),
      )
      .meta({ description: 'Defines which days of the week the Promotion or Tax will applied.' })
      .exactOptional(),
    affiliates: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'Affiliate ID.', examples: ['1'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Affiliate Name.', examples: ['Amazon'] })
              .exactOptional(),
          })
          .meta({ description: 'Object with information of the affiliate.' }),
      )
      .meta({
        description:
          'Marketplace order identifier. The discount will apply to selected affiliates.',
      })
      .exactOptional(),
    applyToAllShippings: z
      .boolean()
      .meta({
        description: 'Promotion or Tax will be applied to all kind of shipping.',
        examples: [false],
      })
      .exactOptional(),
    areSalesChannelIdsExclusive: z
      .boolean()
      .meta({
        description:
          'If set to `false`, this Promotion or Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Promotion or Tax not to be applied.',
        examples: [false],
      })
      .exactOptional(),
    beginDateUtc: z
      .string()
      .meta({
        description: 'Promotion or Tax Begin Date (UTC).',
        examples: ['2020-05-01T18:47:15.89Z'],
      })
      .exactOptional(),
    brands: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'Brand ID.', examples: ['1'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Brand Name.', examples: ['Brand (1)'] })
              .exactOptional(),
          })
          .meta({ description: 'Object with information of the brand.' }),
      )
      .meta({
        description:
          'Object composed by the brands that will activate or deactivate the Promotion or Tax.',
      })
      .exactOptional(),
    brandsAreInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this Promotion or Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Promotion or Tax not to be applied.',
        examples: [true],
      })
      .exactOptional(),
    campaigns: z
      .array(z.any())
      .meta({
        description: 'Campaign Audiences that activate this Promotion or Tax.',
        examples: [['Campaign Audience test']],
      })
      .exactOptional(),
    cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    categories: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'Category ID.', examples: ['1'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Category Name.', examples: ['Vinhos Tintos (1)'] })
              .exactOptional(),
          })
          .meta({ description: 'Object with information of the category.' }),
      )
      .meta({
        description:
          'Object composed by the categories that will activate or deactivate the Promotion or Tax.',
      })
      .exactOptional(),
    categoriesAreInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this Promotion or Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Promotion or Tax not to be applied.',
        examples: [true],
      })
      .exactOptional(),
    clusterExpressions: z
      .array(z.string().meta({ description: 'Cluster expression.', examples: ['birthday=true'] }))
      .meta({ description: 'An expression to use with clusters.' })
      .exactOptional(),
    collections: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'Collection ID.', examples: ['1'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Collection Name.', examples: ['Collection (1)'] })
              .exactOptional(),
          })
          .meta({ description: 'Object with information of the collection.' }),
      )
      .meta({
        description:
          'Object composed by the collections that will activate or deactivate the Promotion or Tax.',
      })
      .exactOptional(),
    collections1BuyTogether: z
      .array(z.string().meta({ description: 'Collection ID.', examples: ['1'] }))
      .meta({
        description:
          'Collections that will generate the Promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
      })
      .exactOptional(),
    collections2BuyTogether: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    collectionsIsInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this Promotion or Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Promotion or Tax not to be applied.',
        examples: [false],
      })
      .exactOptional(),
    compareListPriceAndPrice: z
      .boolean()
      .meta({ description: 'If the **List Price** and **Price** are the same.', examples: [false] })
      .exactOptional(),
    conditionsIds: z
      .array(z.string().meta({ description: 'Condition ID.', examples: ['1'] }))
      .meta({ description: 'Array with conditions IDs.' })
      .exactOptional(),
    coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    cumulative: z
      .boolean()
      .meta({
        description:
          'Defines if a Promotion or Tax can accumulate with another one. (`true`) or not (`false`).',
        examples: [false],
      })
      .exactOptional(),
    daysAgoOfPurchases: z
      .int()
      .meta({
        description: 'Number of days that are considered to add the purchase history.',
        examples: [0],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Internal description of the Promotion or Tax.',
        examples: ['Description of the promotion.'],
      })
      .exactOptional(),
    disableDeal: z.boolean().meta({ deprecated: true }).exactOptional(),
    discountType: z
      .string()
      .meta({
        description: 'The type of discount that will apply to the promotion.',
        examples: ['percentual'],
      })
      .exactOptional(),
    enableBuyTogetherPerSku: z
      .boolean()
      .meta({ description: 'Enable **Buy Together** per SKU.', examples: [false] })
      .exactOptional(),
    endDateUtc: z
      .string()
      .meta({
        description: 'Promotion or Tax End Date (UTC).',
        examples: ['2020-05-01T18:47:15.89Z'],
      })
      .exactOptional(),
    firstBuyIsProfileOptimistic: z
      .boolean()
      .meta({
        description: 'Applies the discount even if the user is not logged.',
        examples: [false],
      })
      .exactOptional(),
    giftListTypes: z
      .array(z.string().meta({ description: 'Gift List Type.', examples: ['Gift SKU'] }))
      .meta({ description: 'Gifts List Type.' })
      .exactOptional(),
    idCalculatorConfiguration: z
      .string()
      .meta({
        description: 'Promotion ID or Tax ID.',
        examples: ['ba087fa9-8587-44b3-8ef1-ade8d053e9e9'],
      })
      .exactOptional(),
    idSeller: z
      .string()
      .meta({ description: 'Seller Name.', examples: ['1'] })
      .exactOptional(),
    idSellerIsInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this Promotion or Tax will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this Promotion or Tax not to be applied.',
        examples: [false],
      })
      .exactOptional(),
    idsSalesChannel: z
      .array(z.string().meta({ description: 'Trade Policy ID.', examples: ['Principal'] }))
      .meta({ description: 'List of Trade Policies that activate this Promotion or Tax.' })
      .exactOptional(),
    installment: z.int().meta({ deprecated: true }).exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description:
          'If set as `true` the Promotion or Tax is activated. If set as `false` the Promotion or Tax is deactivated.',
        examples: [true],
      })
      .exactOptional(),
    isArchived: z
      .boolean()
      .meta({
        description:
          'If set as `true` the Promotion or Tax is archived. If set as `false` the Promotion or Tax is not archived.',
        examples: [false],
      })
      .exactOptional(),
    isDifferentListPriceAndPrice: z
      .boolean()
      .meta({
        description: 'Applies the Promotion or Tax only if the list price and price is different.',
        examples: [false],
      })
      .exactOptional(),
    isFeatured: z
      .boolean()
      .meta({
        description:
          "Insert a flag with the promotion name used in the product's window display and page.",
        examples: [true],
      })
      .exactOptional(),
    isFirstBuy: z
      .boolean()
      .meta({ description: "Applies the discount only if it's a first buy.", examples: [false] })
      .exactOptional(),
    isMinMaxInstallments: z
      .boolean()
      .meta({
        description:
          'Set if the Promotion or Tax will be applied considering a minimum and maximum values for installments.',
        examples: [false],
      })
      .exactOptional(),
    isSlaSelected: z
      .boolean()
      .meta({
        description:
          'Applies selected discount only when one of the defined shipping method is selected by the customer.',
        examples: [false],
      })
      .exactOptional(),
    itemMaxPrice: z
      .number()
      .meta({ description: 'Maximum price of the item.', examples: [0] })
      .exactOptional(),
    itemMinPrice: z
      .number()
      .meta({ description: 'Minimum price of the item.', examples: [0] })
      .exactOptional(),
    lastModified: z
      .string()
      .meta({
        description: 'Date when the Promotion or Tax was last modified.',
        examples: ['2021-02-23T20:58:38.7963862Z'],
      })
      .exactOptional(),
    listSku1BuyTogether: z
      .array(z.any())
      .meta({
        description: 'SKU first list for the promotion **Buy Together**.',
        examples: [['SKU']],
      })
      .exactOptional(),
    listSku2BuyTogether: z
      .array(z.any())
      .meta({
        description: 'SKU second list for the promotion **Buy Together**.',
        examples: [['SKU']],
      })
      .exactOptional(),
    marketingTags: z
      .array(
        z.string().meta({ description: 'Promotion or Tax Marketing tag.', examples: ['MKT1'] }),
      )
      .meta({ description: 'Promotion or Tax Marketing tags.' })
      .exactOptional(),
    marketingTagsAreNotInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `false`, this Promotion or Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Promotion or Tax not to be applied.',
        examples: [false],
      })
      .exactOptional(),
    maxInstallment: z
      .int()
      .meta({ description: 'Maximum value for installment.', examples: [0] })
      .exactOptional(),
    maxNumberOfAffectedItems: z
      .int()
      .meta({ description: 'The maximum number of affected items for a promotion.', examples: [0] })
      .exactOptional(),
    maxNumberOfAffectedItemsGroupKey: z
      .string()
      .meta({
        description: 'The maximum number of affected items by group key for a promotion.',
        examples: ['perCart'],
      })
      .exactOptional(),
    maxPricesPerItems: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    maxUsage: z
      .int()
      .meta({
        description: 'Defines how many times the Promotion or Tax can be used.',
        examples: [0],
      })
      .exactOptional(),
    maxUsagePerClient: z
      .int()
      .meta({
        description: 'Defines if the promotion can be used multiple times per client.',
        examples: [0],
      })
      .exactOptional(),
    maximumUnitPriceDiscount: z
      .number()
      .meta({
        description: 'The maximum price for each item of the purchase will be the price set up.',
        examples: [0],
      })
      .exactOptional(),
    merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    minInstallment: z
      .int()
      .meta({ description: 'Minimum value for installment.', examples: [0] })
      .exactOptional(),
    minimumQuantityBuyTogether: z
      .int()
      .meta({ description: 'Minimum quantity for **Buy Together** promotion.', examples: [0] })
      .exactOptional(),
    multipleUsePerClient: z
      .boolean()
      .meta({
        description: 'Defines if the promotion can be used multiple times per client.',
        examples: [false],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Promotion name or Tax name.', examples: ['Promoção Social Seller'] })
      .exactOptional(),
    newOffset: z
      .number()
      .meta({ description: 'New time offset from UTC in seconds.', examples: [-3] })
      .exactOptional(),
    nominalDiscountValue: z
      .number()
      .meta({
        description: 'Exact discount to be applied for the total purchase value.',
        examples: [0],
      })
      .exactOptional(),
    nominalRewardValue: z
      .number()
      .meta({ description: 'Nominal value for rewards program.', examples: [0] })
      .exactOptional(),
    nominalShippingDiscountValue: z
      .number()
      .meta({ description: 'Exact discount to be applied for the shipping value.', examples: [0] })
      .exactOptional(),
    nominalTax: z
      .number()
      .meta({ description: 'Nominal Tax.', examples: [0] })
      .exactOptional(),
    offset: z
      .int()
      .meta({ description: 'Time offset from UTC in seconds.', examples: [-3] })
      .exactOptional(),
    orderStatusRewardValue: z
      .string()
      .meta({ description: 'Order status reward value.', examples: ['invoiced'] })
      .exactOptional(),
    origin: z
      .string()
      .meta({
        description:
          'Origin of the Promotion or Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
        examples: ['marketplace'],
      })
      .exactOptional(),
    paymentsMethods: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'Payment Method ID.', examples: ['2'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Payment Method Name.', examples: ['Visa (2)'] })
              .exactOptional(),
          })
          .meta({ description: 'Object with information of the Payment Method.' }),
      )
      .meta({
        description:
          'Array composed by all the Payments Methods that activate this Promotion or Tax.',
      })
      .exactOptional(),
    paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    percentualDiscountValue: z
      .number()
      .meta({
        description: 'Percentage discount to be applied for total purchase value.',
        examples: [10],
      })
      .exactOptional(),
    percentualDiscountValueList: z
      .array(z.number().meta({ description: 'Percentual discount value.', examples: [10] }))
      .meta({ description: 'Percentual discount value list.' })
      .exactOptional(),
    percentualDiscountValueList1: z
      .number()
      .meta({
        description:
          'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
        examples: [0],
      })
      .exactOptional(),
    percentualDiscountValueList2: z
      .number()
      .meta({ description: 'Equivalent to `percentualDiscountValueList1`.', examples: [0] })
      .exactOptional(),
    percentualRewardValue: z
      .number()
      .meta({ description: 'Percentage value for rewards program.', examples: [0] })
      .exactOptional(),
    percentualShippingDiscountValue: z
      .number()
      .meta({ description: 'Percentage discount to be applied for shipping value.', examples: [0] })
      .exactOptional(),
    percentualTax: z
      .number()
      .meta({ description: 'Percentual Tax over purchase total value.', examples: [0] })
      .exactOptional(),
    products: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'Product ID.', examples: ['1'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Product Name.', examples: ['Vinho (1)'] })
              .exactOptional(),
          })
          .meta({ description: 'Object with information of the product.' }),
      )
      .meta({
        description:
          'Object composed by the products that will activate or deactivate the Promotion or Tax.',
      })
      .exactOptional(),
    productsAreInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this Promotion or Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Promotion or Tax not to be applied.',
        examples: [true],
      })
      .exactOptional(),
    productsSpecifications: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    quantityToAffectBuyTogether: z
      .int()
      .meta({ description: 'Quantity to affect **Buy Together** promotion.', examples: [0] })
      .exactOptional(),
    rebatePercentualDiscountValue: z
      .number()
      .meta({ description: 'Percentual Shipping Discount Value.', examples: [0] })
      .exactOptional(),
    restrictionsBins: z
      .array(z.string().meta({ description: "Card's BIN.", examples: ['1234'] }))
      .meta({ description: "The discount will be granted if the card's BIN is given." })
      .exactOptional(),
    shippingPercentualTax: z
      .number()
      .meta({ description: 'Shipping Percentual Tax over purchase total value.', examples: [0] })
      .exactOptional(),
    shouldDistributeDiscountAmongMatchedItems: z
      .boolean()
      .meta({ description: 'Should distribute discount among matched items.', examples: [false] })
      .exactOptional(),
    skus: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({ description: 'SKU ID.', examples: ['1'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'SKU Name.', examples: ['Vinho tinto (1)'] })
              .exactOptional(),
          })
          .meta({ description: 'Object with information of the SKU.' }),
      )
      .meta({
        description:
          'Object composed by the SKUs that will activate or deactivate the Promotion or Tax.',
      })
      .exactOptional(),
    skusAreInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this Promotion or Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Promotion or Tax not to be applied.',
        examples: [true],
      })
      .exactOptional(),
    skusGift: z
      .object({
        gifts: z
          .array(z.any())
          .meta({ description: 'Array with SKU Gifts IDs.', examples: [['SKU']] })
          .exactOptional(),
        quantitySelectable: z
          .int()
          .meta({ description: 'Quantity of SKU Gifts.', examples: [0] })
          .exactOptional(),
      })
      .meta({ description: 'SKU Gift Object. Total discount on the product value set as a gift.' })
      .exactOptional(),
    slasIds: z
      .array(z.string().meta({ description: 'Shipping method.', examples: ['Express'] }))
      .meta({
        description:
          'The discount will be granted if the shipping method is the same as the one given.',
      })
      .exactOptional(),
    stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
    totalValueCeling: z
      .number()
      .meta({ description: 'Maximum chart value to activate the Promotion or Tax.', examples: [0] })
      .exactOptional(),
    totalValueFloor: z
      .number()
      .meta({ description: 'Minimum chart value to activate the Promotion or Tax.', examples: [0] })
      .exactOptional(),
    totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
    totalValueMode: z
      .string()
      .meta({
        description:
          'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
        examples: ['IncludeMatchedItems'],
      })
      .exactOptional(),
    totalValuePurchase: z
      .number()
      .meta({
        description:
          'Total value a client must have in past orders to activate the Promotion or Tax.',
        examples: [0],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
        examples: ['regular'],
      })
      .exactOptional(),
    useNewProgressiveAlgorithm: z
      .boolean()
      .meta({ description: 'Use new progressive algorithm.', examples: [false] })
      .exactOptional(),
    utmCampaign: z
      .string()
      .meta({ description: 'Coupon utmCampaign code.', examples: ['testSource'] })
      .exactOptional(),
    utmSource: z
      .string()
      .meta({ description: 'Coupon utmSource code.', examples: ['testSource'] })
      .exactOptional(),
    zipCodeRanges: z
      .array(
        z
          .object({
            inclusive: z
              .boolean()
              .meta({
                description: 'Defines if the zip code applies the promotion.',
                examples: [false],
              })
              .exactOptional(),
          })
          .meta({ description: 'Zip code that applies the promotion.' }),
      )
      .meta({ description: 'Range of the zip code that applies the promotion.' })
      .exactOptional(),
  }),
  response: z.object({
    absoluteShippingDiscountValue: z
      .number()
      .meta({ description: 'Maximum shipping value.' })
      .exactOptional(),
    accumulateWithManualPrice: z
      .boolean()
      .meta({
        description:
          'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
      })
      .exactOptional(),
    activateGiftsMultiplier: z
      .boolean()
      .meta({ description: 'If set as `true`, it activates gifts Multiplier.' })
      .exactOptional(),
    activeDaysOfWeek: z
      .array(z.string().meta({ description: 'Day of the week that the promotion will be valid.' }))
      .meta({ description: 'Defines which days of the week the promotion will applied.' })
      .exactOptional(),
    affiliates: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'Affiliate ID.' }).exactOptional(),
            name: z.string().meta({ description: 'Affiliate Name.' }).exactOptional(),
          })
          .meta({ description: 'Object with information of the affiliate.' }),
      )
      .meta({
        description:
          'Marketplace order identifier. The discount will apply to selected affiliates.',
      })
      .exactOptional(),
    applyToAllShippings: z
      .boolean()
      .meta({ description: 'Promotion will be applied to all kind of shipping.' })
      .exactOptional(),
    areSalesChannelIdsExclusive: z
      .boolean()
      .meta({
        description:
          'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
      })
      .exactOptional(),
    beginDateUtc: z.string().meta({ description: 'Promotion Begin Date (UTC).' }).exactOptional(),
    brands: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
            name: z.string().meta({ description: 'Brand Name.' }).exactOptional(),
          })
          .meta({ description: 'Object with information of the brand.' }),
      )
      .meta({
        description:
          'Object composed by the brands that will activate or deactivate the promotion.',
      })
      .exactOptional(),
    brandsAreInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
      })
      .exactOptional(),
    campaigns: z
      .array(z.any())
      .meta({ description: 'Campaign Audiences that activate this promotion.' })
      .exactOptional(),
    cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    categories: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'Category ID.' }).exactOptional(),
            name: z.string().meta({ description: 'Category Name.' }).exactOptional(),
          })
          .meta({ description: 'Object with information of the category.' }),
      )
      .meta({
        description:
          'Object composed by the categories that will activate or deactivate the promotion.',
      })
      .exactOptional(),
    categoriesAreInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
      })
      .exactOptional(),
    clusterExpressions: z
      .array(z.string().meta({ description: 'Cluster expression.' }))
      .meta({ description: 'An expression to use with clusters.' })
      .exactOptional(),
    collections: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'Collection ID.' }).exactOptional(),
            name: z.string().meta({ description: 'Collection Name.' }).exactOptional(),
          })
          .meta({ description: 'Object with information of the collection.' }),
      )
      .meta({
        description:
          'Object composed by the collections that will activate or deactivate the promotion.',
      })
      .exactOptional(),
    collections1BuyTogether: z
      .array(z.string().meta({ description: 'Collection ID.' }))
      .meta({
        description:
          'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
      })
      .exactOptional(),
    collections2BuyTogether: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    collectionsIsInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
      })
      .exactOptional(),
    compareListPriceAndPrice: z
      .boolean()
      .meta({ description: 'If the **List Price** and **Price** are the same.' })
      .exactOptional(),
    conditionsIds: z
      .array(z.string().meta({ description: 'Condition ID.' }))
      .meta({ description: 'Array with conditions IDs.' })
      .exactOptional(),
    coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    cumulative: z
      .boolean()
      .meta({
        description:
          'Defines if a promotion can accumulate with another one. (`true`) or not (`false`).',
      })
      .exactOptional(),
    daysAgoOfPurchases: z
      .int()
      .meta({ description: 'Number of days that are considered to add the purchase history.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Promotion internal description.' })
      .exactOptional(),
    disableDeal: z.boolean().meta({ deprecated: true }).exactOptional(),
    discountType: z
      .string()
      .meta({ description: 'The type of discount that will apply to the promotion.' })
      .exactOptional(),
    enableBuyTogetherPerSku: z
      .boolean()
      .meta({ description: 'Enable **Buy Together** per SKU.' })
      .exactOptional(),
    endDateUtc: z.string().meta({ description: 'Promotion End Date (UTC).' }).exactOptional(),
    firstBuyIsProfileOptimistic: z
      .boolean()
      .meta({ description: 'Applies the discount even if the user is not logged.' })
      .exactOptional(),
    giftListTypes: z
      .array(z.string().meta({ description: 'Gift List Type.' }))
      .meta({ description: 'Gifts List Type.' })
      .exactOptional(),
    idCalculatorConfiguration: z.string().meta({ description: 'Promotion ID.' }).exactOptional(),
    idSeller: z.string().meta({ description: 'Seller Name.' }).exactOptional(),
    idSellerIsInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this promotion will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
      })
      .exactOptional(),
    idsSalesChannel: z
      .array(z.string().meta({ description: 'Trade Policy ID.' }))
      .meta({ description: 'List of Trade Policies that activate this promotion.' })
      .exactOptional(),
    installment: z.int().meta({ deprecated: true }).exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description:
          'If set as `true` the Promotion is activated. If set as `false` the Promotion is deactivated.',
      })
      .exactOptional(),
    isArchived: z
      .boolean()
      .meta({
        description:
          'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
      })
      .exactOptional(),
    isDifferentListPriceAndPrice: z
      .boolean()
      .meta({ description: 'Applies the promotion only if the list price and price is different.' })
      .exactOptional(),
    isFeatured: z
      .boolean()
      .meta({
        description:
          "Insert a flag with the promotion name used in the product's window display and page.",
      })
      .exactOptional(),
    isFirstBuy: z
      .boolean()
      .meta({ description: "Applies the discount only if it's a first buy." })
      .exactOptional(),
    isMinMaxInstallments: z
      .boolean()
      .meta({
        description:
          'Set if the promotion will be applied considering a minimum and maximum values for installments.',
      })
      .exactOptional(),
    isSlaSelected: z
      .boolean()
      .meta({
        description:
          'Applies selected discount only when one of the defined shipping method is selected by the customer.',
      })
      .exactOptional(),
    itemMaxPrice: z.number().meta({ description: 'Maximum price of the item.' }).exactOptional(),
    itemMinPrice: z.number().meta({ description: 'Minimum price of the item.' }).exactOptional(),
    lastModified: z
      .string()
      .meta({ description: 'When the Promotion was last modified.' })
      .exactOptional(),
    listSku1BuyTogether: z
      .array(z.any())
      .meta({ description: 'SKU first list for the promotion **Buy Together**.' })
      .exactOptional(),
    listSku2BuyTogether: z
      .array(z.any())
      .meta({ description: 'SKU second list for the promotion **Buy Together**.' })
      .exactOptional(),
    marketingTags: z
      .array(z.string().meta({ description: 'Promotion Marketing tag.' }))
      .meta({ description: 'Promotion Marketing tags.' })
      .exactOptional(),
    marketingTagsAreNotInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `false`, this promotion will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this promotion not to be applied.',
      })
      .exactOptional(),
    maxInstallment: z.int().meta({ description: 'Maximum value for installment.' }).exactOptional(),
    maxNumberOfAffectedItems: z
      .int()
      .meta({ description: 'The maximum number of affected items for a promotion.' })
      .exactOptional(),
    maxNumberOfAffectedItemsGroupKey: z
      .string()
      .meta({ description: 'The maximum number of affected items by group key for a promotion.' })
      .exactOptional(),
    maxPricesPerItems: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    maxUsage: z
      .int()
      .meta({ description: 'Defines how many times the promotion can be used.' })
      .exactOptional(),
    maxUsagePerClient: z
      .int()
      .meta({ description: 'Defines if the promotion can be used multiple times per client.' })
      .exactOptional(),
    maximumUnitPriceDiscount: z
      .number()
      .meta({
        description: 'The maximum price for each item of the purchase will be the price set up.',
      })
      .exactOptional(),
    merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    minInstallment: z.int().meta({ description: 'Minimum value for installment.' }).exactOptional(),
    minimumQuantityBuyTogether: z
      .int()
      .meta({ description: 'Minimum quantity for **Buy Together** promotion.' })
      .exactOptional(),
    multipleUsePerClient: z
      .boolean()
      .meta({ description: 'Defines if the promotion can be used multiple times per client.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Promotion Name.' }).exactOptional(),
    newOffset: z
      .number()
      .meta({ description: 'New time offset from UTC in seconds.' })
      .exactOptional(),
    nominalDiscountValue: z
      .number()
      .meta({ description: 'Exact discount to be applied for the total purchase value.' })
      .exactOptional(),
    nominalRewardValue: z
      .number()
      .meta({ description: 'Nominal value for rewards program.' })
      .exactOptional(),
    nominalShippingDiscountValue: z
      .number()
      .meta({ description: 'Exact discount to be applied for the shipping value.' })
      .exactOptional(),
    nominalTax: z.number().meta({ description: 'Nominal Tax.' }).exactOptional(),
    offset: z.int().meta({ description: 'Time offset from UTC in seconds.' }).exactOptional(),
    orderStatusRewardValue: z
      .string()
      .meta({ description: 'Order status reward value.' })
      .exactOptional(),
    origin: z
      .string()
      .meta({
        description:
          'Origin of the promotion, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
      })
      .exactOptional(),
    paymentsMethods: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'Payment Method ID.' }).exactOptional(),
            name: z.string().meta({ description: 'Payment Method Name.' }).exactOptional(),
          })
          .meta({ description: 'Object with information of the Payment Method.' }),
      )
      .meta({ description: 'Array composed by all the Payments Methods.' })
      .exactOptional(),
    paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    percentualDiscountValue: z
      .number()
      .meta({ description: 'Percentage discount to be applied for total purchase value.' })
      .exactOptional(),
    percentualDiscountValueList: z
      .array(z.number().meta({ description: 'Percentual discount value.' }))
      .meta({ description: 'Percentual discount value list.' })
      .exactOptional(),
    percentualDiscountValueList1: z
      .number()
      .meta({
        description:
          'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
      })
      .exactOptional(),
    percentualDiscountValueList2: z
      .number()
      .meta({ description: 'Equivalent to `percentualDiscountValueList1`.' })
      .exactOptional(),
    percentualRewardValue: z
      .number()
      .meta({ description: 'Percentage value for rewards program.' })
      .exactOptional(),
    percentualShippingDiscountValue: z
      .number()
      .meta({ description: 'Percentage discount to be applied for shipping value.' })
      .exactOptional(),
    percentualTax: z
      .number()
      .meta({ description: 'Percentual Tax over purchase total value.' })
      .exactOptional(),
    products: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'Product ID.' }).exactOptional(),
            name: z.string().meta({ description: 'Product Name.' }).exactOptional(),
          })
          .meta({ description: 'Object with information of the product.' }),
      )
      .meta({
        description:
          'Object composed by the products that will activate or deactivate the promotion.',
      })
      .exactOptional(),
    productsAreInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
      })
      .exactOptional(),
    productsSpecifications: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    quantityToAffectBuyTogether: z
      .int()
      .meta({ description: 'Quantity to affect **Buy Together** promotion.' })
      .exactOptional(),
    rebatePercentualDiscountValue: z
      .number()
      .meta({ description: 'Percentual Shipping Discount Value.' })
      .exactOptional(),
    restrictionsBins: z
      .array(z.string().meta({ description: "Card's BIN." }))
      .meta({ description: "The discount will be granted if the card's BIN is given." })
      .exactOptional(),
    shippingPercentualTax: z
      .number()
      .meta({ description: 'Shipping Percentual Tax over purchase total value.' })
      .exactOptional(),
    shouldDistributeDiscountAmongMatchedItems: z
      .boolean()
      .meta({ description: 'Should distribute discount among matched items.' })
      .exactOptional(),
    skus: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
            name: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
          })
          .meta({ description: 'Object with information of the SKU.' }),
      )
      .meta({
        description: 'Object composed by the SKUs that will activate or deactivate the promotion.',
      })
      .exactOptional(),
    skusAreInclusive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
      })
      .exactOptional(),
    skusGift: z
      .object({
        gifts: z.int().meta({ description: 'Array with SKU Gifts IDs.' }).exactOptional(),
        quantitySelectable: z.int().meta({ description: 'Quantity of SKU Gifts.' }).exactOptional(),
      })
      .meta({ description: 'SKU Gift Object. Total discount on the product value set as a gift.' })
      .exactOptional(),
    slasIds: z
      .array(z.string().meta({ description: 'Shipping method.' }))
      .meta({
        description:
          'The discount will be granted if the shipping method is the same as the one given.',
      })
      .exactOptional(),
    stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
    storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
    totalValueCeling: z
      .number()
      .meta({ description: 'Maximum chart value to activate the promotion.' })
      .exactOptional(),
    totalValueFloor: z
      .number()
      .meta({ description: 'Minimum chart value to activate the promotion.' })
      .exactOptional(),
    totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
    totalValueMode: z
      .string()
      .meta({
        description:
          'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
      })
      .exactOptional(),
    totalValuePurchase: z
      .number()
      .meta({
        description: 'Total value a client must have in past orders to active the promotion.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
      })
      .exactOptional(),
    useNewProgressiveAlgorithm: z
      .boolean()
      .meta({ description: 'Use new progressive algorithm.' })
      .exactOptional(),
    utmCampaign: z.string().meta({ description: 'Coupon utmCampaign code.' }).exactOptional(),
    utmSource: z.string().meta({ description: 'Coupon utmSource code.' }).exactOptional(),
    zipCodeRanges: z
      .array(z.any())
      .meta({ description: 'Range of the zip code that applies the promotion.' })
      .exactOptional(),
  }),
})

export const getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationHandler = defineHandler({
  param: z.object({
    idCalculatorConfiguration: z
      .string()
      .meta({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getApiRnbPvtCampaignConfigurationHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().default('application/json'),
  }),
  response: z
    .array(
      z
        .object({
          beginDateUtc: z
            .string()
            .meta({ description: 'Start date of the campaign audience in UTC format.' })
            .exactOptional(),
          endDateUtc: z
            .string()
            .meta({ description: 'End date of the campaign audience in UTC format.' })
            .exactOptional(),
          id: z.string().meta({ description: 'Campaign audience ID.' }).exactOptional(),
          isActive: z
            .boolean()
            .meta({
              description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
            })
            .exactOptional(),
          isAndOperator: z
            .boolean()
            .meta({
              description:
                'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
            })
            .exactOptional(),
          isArchived: z
            .boolean()
            .meta({
              description:
                'Defines if the campaign audience is archived (`true`) or not (`false`).',
            })
            .exactOptional(),
          lastModified: z
            .object({
              dateUtc: z
                .string()
                .meta({ description: 'Date of the most recent update in UTC format.' })
                .exactOptional(),
              user: z
                .string()
                .meta({
                  description:
                    'Email of the user who updated the campaign audience for the latest time.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Object with information about the most recent update of the campaign audience.',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Campaign audience name.' }).exactOptional(),
          targetConfigurations: z
            .array(
              z
                .object({
                  affiliates: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Affiliate ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Affiliate Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the affiliate.' }),
                    )
                    .meta({
                      description:
                        'Marketplace order identifier. The discount will apply to selected affiliates.',
                    })
                    .exactOptional(),
                  areSalesChannelIdsExclusive: z
                    .boolean()
                    .meta({ description: 'Defines if the trade policy IDs are exclusive.' })
                    .exactOptional(),
                  brands: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Brand Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the brand.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the brands that will activate or deactivate the campaign audience.',
                    })
                    .exactOptional(),
                  brandsAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                    })
                    .exactOptional(),
                  campaigns: z
                    .array(z.any())
                    .meta({ description: 'Campaign Audiences that activate this promotion.' })
                    .exactOptional(),
                  cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  categories: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Category ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Category Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the category.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the categories that will activate or deactivate the campaign audience.',
                    })
                    .exactOptional(),
                  categoriesAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                    })
                    .exactOptional(),
                  clusterExpressions: z
                    .array(z.string().meta({ description: 'Cluster expression.' }))
                    .meta({ description: 'An expression to use with clusters.' })
                    .exactOptional(),
                  clusterOperator: z.string().meta({ deprecated: true }).exactOptional(),
                  collections: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Collection ID.' }).exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Collection Name.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Object with information of the collection.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the collections that will activate or deactivate the campaign audience.',
                    })
                    .exactOptional(),
                  collections1BuyTogether: z
                    .array(z.string().meta({ description: 'Collection ID.' }))
                    .meta({
                      description:
                        'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                    })
                    .exactOptional(),
                  collections2BuyTogether: z
                    .array(z.any())
                    .meta({ deprecated: true })
                    .exactOptional(),
                  collectionsIsInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                    })
                    .exactOptional(),
                  compareListPriceAndPrice: z
                    .boolean()
                    .meta({ description: 'If the **List Price** and **Price** are the same.' })
                    .exactOptional(),
                  coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  daysAgoOfPurchases: z
                    .int()
                    .meta({
                      description:
                        'Number of days that are considered to add the purchase history.',
                    })
                    .exactOptional(),
                  enableBuyTogetherPerSku: z
                    .boolean()
                    .meta({ description: 'Enable **Buy Together** per SKU.' })
                    .exactOptional(),
                  featured: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the target audience is featured (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  firstBuyIsProfileOptimistic: z
                    .boolean()
                    .meta({ description: 'Applies the discount even if the user is not logged.' })
                    .exactOptional(),
                  giftListTypes: z
                    .array(z.string().meta({ description: 'Gift List Type.' }))
                    .meta({ description: 'Gifts List Type.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Target audience ID.' }).exactOptional(),
                  idSellerIsInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if at least one of the sellers must be valid to active the campaign audience.',
                    })
                    .exactOptional(),
                  idsSalesChannel: z
                    .array(z.string().meta({ description: 'Trade policy ID.' }))
                    .meta({
                      description:
                        'Array with all the trade policies that activate the campaign audience.',
                    })
                    .exactOptional(),
                  installment: z.int().meta({ deprecated: true }).exactOptional(),
                  isDifferentListPriceAndPrice: z
                    .boolean()
                    .meta({
                      description:
                        'Applies the campaign audience only if the list price and price is different.',
                    })
                    .exactOptional(),
                  isFirstBuy: z
                    .boolean()
                    .meta({ description: "Applies the discount only if it's a first buy." })
                    .exactOptional(),
                  isMinMaxInstallments: z
                    .boolean()
                    .meta({
                      description:
                        'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                    })
                    .exactOptional(),
                  isSlaSelected: z
                    .boolean()
                    .meta({
                      description:
                        'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                    })
                    .exactOptional(),
                  itemMaxPrice: z
                    .number()
                    .meta({ description: 'Maximum price of the item.' })
                    .exactOptional(),
                  itemMinPrice: z
                    .number()
                    .meta({ description: 'Minimum price of the item.' })
                    .exactOptional(),
                  listBrand1BuyTogether: z
                    .array(z.any())
                    .meta({ description: 'Brand first list for the promotion **Buy Together.' })
                    .exactOptional(),
                  listCategory1BuyTogether: z
                    .array(z.any())
                    .meta({
                      description: 'Category first list for the promotion **Buy Together**.',
                    })
                    .exactOptional(),
                  listSku1BuyTogether: z
                    .array(z.any())
                    .meta({ description: 'SKU first list for the promotion **Buy Together**.' })
                    .exactOptional(),
                  listSku2BuyTogether: z
                    .array(z.any())
                    .meta({ description: 'SKU second list for the promotion **Buy Together**.' })
                    .exactOptional(),
                  marketingTags: z
                    .array(z.string().meta({ description: 'Campaign audience marketing tags.' }))
                    .meta({ description: "Array with all the campaign audience's marketing tags." })
                    .exactOptional(),
                  marketingTagsAreNotInclusive: z
                    .boolean()
                    .meta({ description: 'Defines if marketing tags are not inclusive.' })
                    .exactOptional(),
                  maxInstallment: z
                    .int()
                    .meta({ description: 'Maximum value for installment.' })
                    .exactOptional(),
                  maxUsage: z
                    .int()
                    .meta({
                      description: 'Defines how many times the campaign audience can be used.',
                    })
                    .exactOptional(),
                  maxUsagePerClient: z
                    .int()
                    .meta({
                      description:
                        'Defines if the campaign audience can be used multiple times per client.',
                    })
                    .exactOptional(),
                  merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  minInstallment: z
                    .int()
                    .meta({ description: 'Minimum value for installment.' })
                    .exactOptional(),
                  minimumQuantityBuyTogether: z
                    .int()
                    .meta({ description: 'Minimum quantity for **Buy Together** promotion.' })
                    .exactOptional(),
                  multipleUsePerClient: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the campaign audience can be used multiple times per client.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Target audience name.' }).exactOptional(),
                  origin: z
                    .string()
                    .meta({
                      description:
                        'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                    })
                    .exactOptional(),
                  paymentsMethods: z
                    .array(
                      z
                        .object({
                          id: z
                            .string()
                            .meta({ description: 'Payment Method ID.' })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Payment Method Name.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Object with information of the Payment Method.' }),
                    )
                    .meta({ description: 'Array composed by all the Payments Methods.' })
                    .exactOptional(),
                  paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  percentualDiscountValueList: z
                    .array(z.number().meta({ description: 'Percentual discount value.' }))
                    .meta({ description: 'Percentual discount value list.' })
                    .exactOptional(),
                  products: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Product Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the product.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the products that will activate or deactivate the campaign audience.',
                    })
                    .exactOptional(),
                  productsAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                    })
                    .exactOptional(),
                  productsSpecifications: z
                    .array(z.any())
                    .meta({ deprecated: true })
                    .exactOptional(),
                  quantityToAffectBuyTogether: z
                    .int()
                    .meta({ description: 'Quantity to affect **Buy Together** promotion.' })
                    .exactOptional(),
                  restrictionsBins: z
                    .array(z.string().meta({ description: "Card's BIN." }))
                    .meta({
                      description: "The discount will be granted if the card's BIN is given.",
                    })
                    .exactOptional(),
                  shouldDistributeDiscountAmongMatchedItems: z
                    .boolean()
                    .meta({ description: 'Should distribute discount among matched items.' })
                    .exactOptional(),
                  skus: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the SKU.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                    })
                    .exactOptional(),
                  skusAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                    })
                    .exactOptional(),
                  slasIds: z
                    .array(z.string().meta({ description: 'Shipping method.' }))
                    .meta({
                      description:
                        'The discount will be granted if the shipping method is the same as the one given.',
                    })
                    .exactOptional(),
                  stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
                  totalValueCeling: z
                    .number()
                    .meta({ description: 'Maximum chart value to active the campaign audience.' })
                    .exactOptional(),
                  totalValueFloor: z
                    .number()
                    .meta({ description: 'Minimum chart value to active the campaign audience.' })
                    .exactOptional(),
                  totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
                  totalValueMode: z
                    .string()
                    .meta({ description: 'Total chart value to active the campaign audience.' })
                    .exactOptional(),
                  totalValuePurchase: z
                    .number()
                    .meta({
                      description:
                        'Total value a client must have in past orders to active the campaign audience.',
                    })
                    .exactOptional(),
                  useNewProgressiveAlgorithm: z
                    .boolean()
                    .meta({ description: 'Use new progressive algorithm.' })
                    .exactOptional(),
                  zipCodeRanges: z
                    .array(
                      z
                        .object({
                          inclusive: z
                            .boolean()
                            .meta({
                              description: 'Defines if the zip code applies the campaign audience.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Zip code that applies the campaign audience.' }),
                    )
                    .meta({
                      description: 'Range of the zip code that applies the campaign audience.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Object with information about the target audience.' }),
            )
            .meta({
              description:
                'Array that contains all target audience that the campaign audience will be valid.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Object containing information about the campaign audience.' }),
    )
    .meta({ description: 'Array of campaign audiences.' }),
})

export const postApiRnbPvtCampaignConfigurationHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    beginDateUtc: z
      .string()
      .meta({
        description: 'Start date of the campaign audience in UTC format.',
        examples: ['2020-05-01T21:30:00Z'],
      })
      .exactOptional(),
    endDateUtc: z
      .string()
      .meta({
        description: 'End date of the campaign audience in UTC format.',
        examples: ['2020-05-02T01:30:00Z'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Campaign audience ID.',
        examples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'],
      })
      .exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
        examples: [true],
      })
      .exactOptional(),
    isAndOperator: z
      .boolean()
      .meta({
        description:
          'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
        examples: [true],
      })
      .exactOptional(),
    isArchived: z
      .boolean()
      .meta({
        description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
        examples: [false],
      })
      .exactOptional(),
    lastModified: z
      .object({
        dateUtc: z
          .string()
          .meta({
            description: 'Date of the last update in UTC format.',
            examples: ['2020-05-01T21:22:01.807398Z'],
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description: 'Email of the user who made the last update.',
            examples: ['email@email.com'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'Object with information about the last update of the campaign audience.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Campaign audience name.', examples: ['Interna'] })
      .exactOptional(),
    targetConfigurations: z
      .array(
        z
          .object({
            affiliates: z
              .array(
                z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Affiliate ID.', examples: ['1'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Affiliate Name.', examples: ['Amazon'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Object with information of the affiliate.' }),
              )
              .meta({
                description:
                  'Marketplace order identifier. The discount will apply to selected affiliates.',
              })
              .exactOptional(),
            areSalesChannelIdsExclusive: z
              .boolean()
              .meta({
                description: 'Shows if the trade policy IDs are exclusive.',
                examples: [false],
              })
              .exactOptional(),
            brands: z
              .array(
                z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Brand ID.', examples: ['1'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Brand Name.', examples: ['Brand (1)'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Object with information of the brand.' }),
              )
              .meta({
                description:
                  'Object composed by the brands that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            brandsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            campaigns: z
              .array(z.any())
              .meta({
                description: 'Campaign Audiences that activate this promotion.',
                examples: [[]],
              })
              .exactOptional(),
            cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            categories: z
              .array(
                z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Category ID.', examples: ['1'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Category Name.', examples: ['Vinhos Tintos (1)'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Object with information of the category.' }),
              )
              .meta({
                description:
                  'Object composed by the categories that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            categoriesAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            clusterExpressions: z
              .array(
                z
                  .string()
                  .meta({ description: 'Cluster expression.', examples: ['birthday=true'] }),
              )
              .meta({ description: 'An expression to use with clusters.' })
              .exactOptional(),
            clusterOperator: z.string().meta({ deprecated: true }).exactOptional(),
            collections: z
              .array(
                z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Collection ID.', examples: ['1'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Collection Name.', examples: ['Collection (1)'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Object with information of the collection.' }),
              )
              .meta({
                description:
                  'Object composed by the collections that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            collections1BuyTogether: z
              .array(z.string().meta({ description: 'Collection ID.', examples: ['1'] }))
              .meta({
                description:
                  'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
              })
              .exactOptional(),
            collections2BuyTogether: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            collectionsIsInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            compareListPriceAndPrice: z
              .boolean()
              .meta({
                description: 'If the **List Price** and **Price** are the same.',
                examples: [false],
              })
              .exactOptional(),
            coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            daysAgoOfPurchases: z
              .int()
              .meta({
                description: 'Number of days that are considered to add the purchase history.',
                examples: [0],
              })
              .exactOptional(),
            enableBuyTogetherPerSku: z
              .boolean()
              .meta({ description: 'Enable **Buy Together** per SKU.', examples: [false] })
              .exactOptional(),
            featured: z
              .boolean()
              .meta({
                description:
                  'Defines if the target audience is featured (`true`) or not (`false`).',
                examples: [false],
              })
              .exactOptional(),
            firstBuyIsProfileOptimistic: z
              .boolean()
              .meta({
                description: 'Applies the discount even if the user is not logged.',
                examples: [false],
              })
              .exactOptional(),
            giftListTypes: z
              .array(z.string().meta({ description: 'Gift List Type.', examples: ['Wishlist'] }))
              .meta({ description: 'Gifts List Type.' })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'Target audience ID.',
                examples: ['77ae1e4c-a216-4b15-a4a3-ae64ec298988'],
              })
              .exactOptional(),
            idSellerIsInclusive: z
              .boolean()
              .meta({
                description:
                  'Shows if at least one of the sellers must be valid to active the campaign audience.',
                examples: [false],
              })
              .exactOptional(),
            idsSalesChannel: z
              .array(z.string().meta({ description: 'Trade policy ID.', examples: ['Principal'] }))
              .meta({ description: 'Shows the trade policies that active the campaign audience.' })
              .exactOptional(),
            installment: z.int().meta({ deprecated: true }).exactOptional(),
            isDifferentListPriceAndPrice: z
              .boolean()
              .meta({
                description:
                  'Applies the campaign audience only if the list price and price is different.',
                examples: [false],
              })
              .exactOptional(),
            isFirstBuy: z
              .boolean()
              .meta({
                description: "Applies the discount only if it's a first buy.",
                examples: [false],
              })
              .exactOptional(),
            isMinMaxInstallments: z
              .boolean()
              .meta({
                description:
                  'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                examples: [false],
              })
              .exactOptional(),
            isSlaSelected: z
              .boolean()
              .meta({
                description:
                  'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                examples: [false],
              })
              .exactOptional(),
            itemMaxPrice: z
              .number()
              .meta({ description: 'Maximum price of the item.', examples: [0] })
              .exactOptional(),
            itemMinPrice: z
              .number()
              .meta({ description: 'Minimum price of the item.', examples: [0] })
              .exactOptional(),
            listBrand1BuyTogether: z
              .array(z.any())
              .meta({
                description: 'Brand first list for the promotion **Buy Together.',
                examples: [[]],
              })
              .exactOptional(),
            listCategory1BuyTogether: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Category ID.', examples: ['1'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Category name.', examples: ['Vinhos Tintos (1)'] })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Category first list for the promotion **Buy Together**.' })
              .exactOptional(),
            listSku1BuyTogether: z
              .array(z.any())
              .meta({
                description: 'SKU first list for the promotion **Buy Together**.',
                examples: [[]],
              })
              .exactOptional(),
            listSku2BuyTogether: z
              .array(z.any())
              .meta({
                description: 'SKU second list for the promotion **Buy Together**.',
                examples: [[]],
              })
              .exactOptional(),
            marketingTags: z
              .array(
                z
                  .string()
                  .meta({ description: 'Campaign audience marketing tags.', examples: ['MKT1'] }),
              )
              .meta({ description: "Array with all campaign audience's marketing tags." })
              .exactOptional(),
            marketingTagsAreNotInclusive: z
              .boolean()
              .meta({
                description: 'Shows if marketing tags are not inclusive.',
                examples: [false],
              })
              .exactOptional(),
            maxInstallment: z
              .int()
              .meta({ description: 'Maximum value for installment.', examples: [0] })
              .exactOptional(),
            maxUsage: z
              .int()
              .meta({
                description: 'Defines how many times the campaign audience can be used.',
                examples: [0],
              })
              .exactOptional(),
            maxUsagePerClient: z
              .int()
              .meta({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
                examples: [0],
              })
              .exactOptional(),
            merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            minInstallment: z
              .int()
              .meta({ description: 'Minimum value for installment.', examples: [0] })
              .exactOptional(),
            minimumQuantityBuyTogether: z
              .int()
              .meta({
                description: 'Minimum quantity for **Buy Together** promotion.',
                examples: [1],
              })
              .exactOptional(),
            multipleUsePerClient: z
              .boolean()
              .meta({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
                examples: [false],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Target audience name.', examples: ['Social Sellers'] })
              .exactOptional(),
            origin: z
              .string()
              .meta({
                description:
                  'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                examples: ['Marketplace'],
              })
              .exactOptional(),
            paymentsMethods: z
              .array(
                z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Payment Method ID.', examples: ['2'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Payment Method Name.', examples: ['Visa (2)'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Object with information of the Payment Method.' }),
              )
              .meta({ description: 'Array composed by all the Payments Methods.' })
              .exactOptional(),
            paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            percentualDiscountValueList: z
              .array(z.number().meta({ description: 'Percentual discount value.', examples: [0] }))
              .meta({ description: 'Percentual discount value list.' })
              .exactOptional(),
            products: z
              .array(
                z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Product ID.', examples: ['1'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Product Name.', examples: ['Vinho (1)'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Object with information of the product.' }),
              )
              .meta({
                description:
                  'Object composed by the products that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            productsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            productsSpecifications: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            quantityToAffectBuyTogether: z
              .int()
              .meta({
                description: 'Quantity to affect **Buy Together** promotion.',
                examples: [0],
              })
              .exactOptional(),
            restrictionsBins: z
              .array(z.string().meta({ description: "Card's BIN.", examples: ['1234'] }))
              .meta({ description: "The discount will be granted if the card's BIN is given." })
              .exactOptional(),
            shouldDistributeDiscountAmongMatchedItems: z
              .boolean()
              .meta({
                description: 'Should distribute discount among matched items.',
                examples: [false],
              })
              .exactOptional(),
            skus: z
              .array(
                z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'SKU ID.', examples: ['1'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'SKU Name.', examples: ['Vinho tinto (1)'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Object with information of the SKU.' }),
              )
              .meta({
                description:
                  'Object composed by the SKUs that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            skusAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                examples: [true],
              })
              .exactOptional(),
            slasIds: z
              .array(z.string().meta({ description: 'Shipping method.', examples: ['Express'] }))
              .meta({
                description:
                  'The discount will be granted if the shipping method is the same as the one given.',
              })
              .exactOptional(),
            stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
            totalValueCeling: z
              .number()
              .meta({
                description: 'Maximum chart value to active the campaign audience.',
                examples: [0],
              })
              .exactOptional(),
            totalValueFloor: z
              .number()
              .meta({
                description: 'Minimum chart value to active the campaign audience.',
                examples: [40],
              })
              .exactOptional(),
            totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
            totalValueMode: z
              .string()
              .meta({
                description: 'Total chart value to active the campaign audience.',
                examples: ['IncludeMatchedItems'],
              })
              .exactOptional(),
            totalValuePurchase: z
              .number()
              .meta({
                description:
                  'Total value a client must have in past orders to active the campaign audience.',
                examples: [0],
              })
              .exactOptional(),
            useNewProgressiveAlgorithm: z
              .boolean()
              .meta({ description: 'Use new progressive algorithm.', examples: [false] })
              .exactOptional(),
            zipCodeRanges: z
              .array(
                z
                  .object({
                    inclusive: z
                      .boolean()
                      .meta({
                        description: 'Defines if the zip code applies the campaign audience.',
                        examples: [false],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Zip code that applies the campaign audience.' }),
              )
              .meta({ description: 'Range of the zip code that applies the campaign audience.' })
              .exactOptional(),
          })
          .meta({ description: 'Object with information about the target audience.' }),
      )
      .meta({
        description:
          'Array that contains all target audience that the campaign audience will be valid.',
      })
      .exactOptional(),
  }),
  response: z.object({
    beginDateUtc: z
      .string()
      .meta({ description: 'Start date of the campaign audience in UTC format.' })
      .exactOptional(),
    endDateUtc: z
      .string()
      .meta({ description: 'End date of the campaign audience in UTC format.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Campaign audience ID.' }).exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
      })
      .exactOptional(),
    isAndOperator: z
      .boolean()
      .meta({
        description:
          'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
      })
      .exactOptional(),
    isArchived: z
      .boolean()
      .meta({
        description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
      })
      .exactOptional(),
    lastModified: z
      .object({
        dateUtc: z
          .string()
          .meta({ description: 'Date of the most recent update in UTC format.' })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description: 'Email of the user who updated the campaign audience for the latest time.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Object with information about the most recent update of the campaign audience.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Campaign audience name.' }).exactOptional(),
    targetConfigurations: z
      .array(
        z
          .object({
            affiliates: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Affiliate ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Affiliate Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the affiliate.' }),
              )
              .meta({
                description:
                  'Marketplace order identifier. The discount will apply to selected affiliates.',
              })
              .exactOptional(),
            areSalesChannelIdsExclusive: z
              .boolean()
              .meta({ description: 'Defines if the trade policy IDs are exclusive.' })
              .exactOptional(),
            brands: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Brand Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the brand.' }),
              )
              .meta({
                description:
                  'Object composed by the brands that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            brandsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
              })
              .exactOptional(),
            campaigns: z
              .array(z.any())
              .meta({ description: 'Campaign Audiences that activate this promotion.' })
              .exactOptional(),
            cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            categories: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Category ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Category Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the category.' }),
              )
              .meta({
                description:
                  'Object composed by the categories that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            categoriesAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
              })
              .exactOptional(),
            clusterExpressions: z
              .array(z.string().meta({ description: 'Cluster expression.' }))
              .meta({ description: 'An expression to use with clusters.' })
              .exactOptional(),
            clusterOperator: z.string().meta({ deprecated: true }).exactOptional(),
            collections: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Collection ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Collection Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the collection.' }),
              )
              .meta({
                description:
                  'Object composed by the collections that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            collections1BuyTogether: z
              .array(z.string().meta({ description: 'Collection ID.' }))
              .meta({
                description:
                  'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
              })
              .exactOptional(),
            collections2BuyTogether: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            collectionsIsInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
              })
              .exactOptional(),
            compareListPriceAndPrice: z
              .boolean()
              .meta({ description: 'If the **List Price** and **Price** are the same.' })
              .exactOptional(),
            coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            daysAgoOfPurchases: z
              .int()
              .meta({
                description: 'Number of days that are considered to add the purchase history.',
              })
              .exactOptional(),
            enableBuyTogetherPerSku: z
              .boolean()
              .meta({ description: 'Enable **Buy Together** per SKU.' })
              .exactOptional(),
            featured: z
              .boolean()
              .meta({
                description: 'Defines if the target audience is feature (`true`) or not (`false`).',
              })
              .exactOptional(),
            firstBuyIsProfileOptimistic: z
              .boolean()
              .meta({ description: 'Applies the discount even if the user is not logged.' })
              .exactOptional(),
            giftListTypes: z
              .array(z.string().meta({ description: 'Gift List Type.' }))
              .meta({ description: 'Gifts List Type.' })
              .exactOptional(),
            id: z.string().meta({ description: 'Target audience ID.' }).exactOptional(),
            idSellerIsInclusive: z
              .boolean()
              .meta({
                description:
                  'Defines if at least one of the sellers must be valid to active the campaign audience.',
              })
              .exactOptional(),
            idsSalesChannel: z
              .array(z.string().meta({ description: 'Trade policy ID.' }))
              .meta({
                description:
                  'Array with all the trade policies that activate the campaign audience.',
              })
              .exactOptional(),
            installment: z.int().meta({ deprecated: true }).exactOptional(),
            isDifferentListPriceAndPrice: z
              .boolean()
              .meta({
                description:
                  'Applies the campaign audience only if the list price and price is different.',
              })
              .exactOptional(),
            isFirstBuy: z
              .boolean()
              .meta({ description: "Applies the discount only if it's a first buy." })
              .exactOptional(),
            isMinMaxInstallments: z
              .boolean()
              .meta({
                description:
                  'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
              })
              .exactOptional(),
            isSlaSelected: z
              .boolean()
              .meta({
                description:
                  'Applies selected discount only when one of the defined shipping method is selected by the customer.',
              })
              .exactOptional(),
            itemMaxPrice: z
              .number()
              .meta({ description: 'Maximum price of the item.' })
              .exactOptional(),
            itemMinPrice: z
              .number()
              .meta({ description: 'Minimum price of the item.' })
              .exactOptional(),
            listBrand1BuyTogether: z
              .array(z.any())
              .meta({ description: 'Brand first list for the promotion **Buy Together.' })
              .exactOptional(),
            listCategory1BuyTogether: z
              .array(z.any())
              .meta({ description: 'Category first list for the promotion **Buy Together**.' })
              .exactOptional(),
            listSku1BuyTogether: z
              .array(z.any())
              .meta({ description: 'SKU first list for the promotion **Buy Together**.' })
              .exactOptional(),
            listSku2BuyTogether: z
              .array(z.any())
              .meta({ description: 'SKU second list for the promotion **Buy Together**.' })
              .exactOptional(),
            marketingTags: z
              .array(z.string().meta({ description: 'Campaign audience marketing tags.' }))
              .meta({ description: "Array with all the campaign audience's marketing tags." })
              .exactOptional(),
            marketingTagsAreNotInclusive: z
              .boolean()
              .meta({ description: 'Defines if marketing tags are not inclusive.' })
              .exactOptional(),
            maxInstallment: z
              .int()
              .meta({ description: 'Maximum value for installment.' })
              .exactOptional(),
            maxUsage: z
              .int()
              .meta({ description: 'Defines how many times the campaign audience can be used.' })
              .exactOptional(),
            maxUsagePerClient: z
              .int()
              .meta({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
              })
              .exactOptional(),
            merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            minInstallment: z
              .int()
              .meta({ description: 'Minimum value for installment.' })
              .exactOptional(),
            minimumQuantityBuyTogether: z
              .int()
              .meta({ description: 'Minimum quantity for **Buy Together** promotion.' })
              .exactOptional(),
            multipleUsePerClient: z
              .boolean()
              .meta({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
              })
              .exactOptional(),
            name: z.string().meta({ description: 'Target audience name.' }).exactOptional(),
            origin: z
              .string()
              .meta({
                description:
                  'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
              })
              .exactOptional(),
            paymentsMethods: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Payment Method ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Payment Method Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the Payment Method.' }),
              )
              .meta({ description: 'Array composed by all the Payments Methods.' })
              .exactOptional(),
            paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            percentualDiscountValueList: z
              .array(z.number().meta({ description: 'Percentual discount value.' }))
              .meta({ description: 'Percentual discount value list.' })
              .exactOptional(),
            products: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Product Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the product.' }),
              )
              .meta({
                description:
                  'Object composed by the products that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            productsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
              })
              .exactOptional(),
            productsSpecifications: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            quantityToAffectBuyTogether: z
              .int()
              .meta({ description: 'Quantity to affect **Buy Together** promotion.' })
              .exactOptional(),
            restrictionsBins: z
              .array(z.string().meta({ description: "Card's BIN." }))
              .meta({ description: "The discount will be granted if the card's BIN is given." })
              .exactOptional(),
            shouldDistributeDiscountAmongMatchedItems: z
              .boolean()
              .meta({ description: 'Should distribute discount among matched items.' })
              .exactOptional(),
            skus: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the SKU.' }),
              )
              .meta({
                description:
                  'Object composed by the SKUs that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            skusAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
              })
              .exactOptional(),
            slasIds: z
              .array(z.string().meta({ description: 'Shipping method.' }))
              .meta({
                description:
                  'The discount will be granted if the shipping method is the same as the one given.',
              })
              .exactOptional(),
            stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
            totalValueCeling: z
              .number()
              .meta({ description: 'Maximum chart value to active the campaign audience.' })
              .exactOptional(),
            totalValueFloor: z
              .number()
              .meta({ description: 'Minimum chart value to active the campaign audience.' })
              .exactOptional(),
            totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
            totalValueMode: z
              .string()
              .meta({ description: 'Total chart value to active the campaign audience.' })
              .exactOptional(),
            totalValuePurchase: z
              .number()
              .meta({
                description:
                  'Total value a client must have in past orders to active the campaign audience.',
              })
              .exactOptional(),
            useNewProgressiveAlgorithm: z
              .boolean()
              .meta({ description: 'Use new progressive algorithm.' })
              .exactOptional(),
            zipCodeRanges: z
              .array(
                z
                  .object({
                    inclusive: z
                      .boolean()
                      .meta({
                        description: 'Defines if the zip code applies the campaign audience.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Zip code that applies the campaign audience.' }),
              )
              .meta({ description: 'Range of the zip code that applies the campaign audience.' })
              .exactOptional(),
          })
          .meta({ description: 'Object with information about the target audience.' }),
      )
      .meta({
        description:
          'Array that contains all target audience that the campaign audience will be valid.',
      })
      .exactOptional(),
  }),
})

export const getApiRnbPvtCampaignConfigurationCampaignIdHandler = defineHandler({
  param: z.object({
    campaignId: z.string().meta({ examples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    beginDateUtc: z
      .string()
      .meta({ description: 'Start date of the campaign audience in UTC format.' })
      .exactOptional(),
    endDateUtc: z
      .string()
      .meta({ description: 'End date of the campaign audience in UTC format.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Campaign audience ID.' }).exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
      })
      .exactOptional(),
    isAndOperator: z
      .boolean()
      .meta({
        description:
          'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
      })
      .exactOptional(),
    isArchived: z
      .boolean()
      .meta({
        description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
      })
      .exactOptional(),
    lastModified: z
      .object({
        dateUtc: z
          .string()
          .meta({ description: 'Date of the most recent update in UTC format.' })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description: 'Email of the user who updated the campaign audience for the latest time.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Object with information about the most recent update of the campaign audience.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Campaign audience name.' }).exactOptional(),
    targetConfigurations: z
      .array(
        z
          .object({
            affiliates: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Affiliate ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Affiliate Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the affiliate.' }),
              )
              .meta({
                description:
                  'Marketplace order identifier. The discount will apply to selected affiliates.',
              })
              .exactOptional(),
            areSalesChannelIdsExclusive: z
              .boolean()
              .meta({ description: 'Defines if the trade policy IDs are exclusive.' })
              .exactOptional(),
            brands: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Brand Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the brand.' }),
              )
              .meta({
                description:
                  'Object composed by the brands that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            brandsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
              })
              .exactOptional(),
            campaigns: z
              .array(z.any())
              .meta({ description: 'Campaign Audiences that activate this promotion.' })
              .exactOptional(),
            cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            categories: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Category ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Category Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the category.' }),
              )
              .meta({
                description:
                  'Object composed by the categories that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            categoriesAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
              })
              .exactOptional(),
            clusterExpressions: z
              .array(z.string().meta({ description: 'Cluster expression.' }))
              .meta({ description: 'An expression to use with clusters.' })
              .exactOptional(),
            collections: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Collection ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Collection Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the collection.' }),
              )
              .meta({
                description:
                  'Object composed by the collections that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            collections1BuyTogether: z
              .array(z.string().meta({ description: 'Collection ID.' }))
              .meta({
                description:
                  'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
              })
              .exactOptional(),
            collections2BuyTogether: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            collectionsIsInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
              })
              .exactOptional(),
            compareListPriceAndPrice: z
              .boolean()
              .meta({ description: 'If the **List Price** and **Price** are the same.' })
              .exactOptional(),
            coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            daysAgoOfPurchases: z
              .int()
              .meta({
                description: 'Number of days that are considered to add the purchase history.',
              })
              .exactOptional(),
            enableBuyTogetherPerSku: z
              .boolean()
              .meta({ description: 'Enable **Buy Together** per SKU.' })
              .exactOptional(),
            featured: z
              .boolean()
              .meta({
                description:
                  'Defines if the target audience is featured (`true`) or not (`false`).',
              })
              .exactOptional(),
            firstBuyIsProfileOptimistic: z
              .boolean()
              .meta({ description: 'Applies the discount even if the user is not logged.' })
              .exactOptional(),
            giftListTypes: z
              .array(z.string().meta({ description: 'Gift List Type.' }))
              .meta({ description: 'Gifts List Type.' })
              .exactOptional(),
            id: z.string().meta({ description: 'Target audience ID.' }).exactOptional(),
            idSellerIsInclusive: z
              .boolean()
              .meta({
                description:
                  'Defines if at least one of the sellers must be valid to active the campaign audience.',
              })
              .exactOptional(),
            idsSalesChannel: z
              .array(z.string().meta({ description: 'Trade policy ID.' }))
              .meta({
                description:
                  'Array with all the trade policies that activate the campaign audience.',
              })
              .exactOptional(),
            installment: z.int().meta({ deprecated: true }).exactOptional(),
            isDifferentListPriceAndPrice: z
              .boolean()
              .meta({
                description:
                  'Applies the campaign audience only if the list price and price is different.',
              })
              .exactOptional(),
            isFirstBuy: z
              .boolean()
              .meta({ description: "Applies the discount only if it's a first buy." })
              .exactOptional(),
            isMinMaxInstallments: z
              .boolean()
              .meta({
                description:
                  'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
              })
              .exactOptional(),
            isSlaSelected: z
              .boolean()
              .meta({
                description:
                  'Applies selected discount only when one of the defined shipping method is selected by the customer.',
              })
              .exactOptional(),
            itemMaxPrice: z
              .number()
              .meta({ description: 'Maximum price of the item.' })
              .exactOptional(),
            itemMinPrice: z
              .number()
              .meta({ description: 'Minimum price of the item.' })
              .exactOptional(),
            listBrand1BuyTogether: z
              .array(z.any())
              .meta({ description: 'Brand first list for the promotion **Buy Together.' })
              .exactOptional(),
            listCategory1BuyTogether: z
              .array(z.any())
              .meta({ description: 'Category first list for the promotion **Buy Together**.' })
              .exactOptional(),
            listSku1BuyTogether: z
              .array(z.any())
              .meta({ description: 'SKU first list for the promotion **Buy Together**.' })
              .exactOptional(),
            listSku2BuyTogether: z
              .array(z.any())
              .meta({ description: 'SKU second list for the promotion **Buy Together**.' })
              .exactOptional(),
            marketingTags: z
              .array(z.string().meta({ description: 'Campaign audience marketing tags.' }))
              .meta({ description: "Array with all the campaign audience's marketing tags." })
              .exactOptional(),
            marketingTagsAreNotInclusive: z
              .boolean()
              .meta({ description: 'Defines if marketing tags are not inclusive.' })
              .exactOptional(),
            maxInstallment: z
              .int()
              .meta({ description: 'Maximum value for installment.' })
              .exactOptional(),
            maxUsage: z
              .int()
              .meta({ description: 'Defines how many times the campaign audience can be used.' })
              .exactOptional(),
            maxUsagePerClient: z
              .int()
              .meta({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
              })
              .exactOptional(),
            merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            minInstallment: z
              .int()
              .meta({ description: 'Minimum value for installment.' })
              .exactOptional(),
            minimumQuantityBuyTogether: z
              .int()
              .meta({ description: 'Minimum quantity for **Buy Together** promotion.' })
              .exactOptional(),
            multipleUsePerClient: z
              .boolean()
              .meta({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
              })
              .exactOptional(),
            name: z.string().meta({ description: 'Target audience name.' }).exactOptional(),
            origin: z
              .string()
              .meta({
                description:
                  'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
              })
              .exactOptional(),
            paymentsMethods: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Payment Method ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Payment Method Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the Payment Method.' }),
              )
              .meta({ description: 'Array composed by all the Payments Methods.' })
              .exactOptional(),
            paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            percentualDiscountValueList: z
              .array(z.number().meta({ description: 'Percentual discount value.' }))
              .meta({ description: 'Percentual discount value list.' })
              .exactOptional(),
            products: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Product Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the product.' }),
              )
              .meta({
                description:
                  'Object composed by the products that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            productsAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
              })
              .exactOptional(),
            productsSpecifications: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            quantityToAffectBuyTogether: z
              .int()
              .meta({ description: 'Quantity to affect **Buy Together** promotion.' })
              .exactOptional(),
            restrictionsBins: z
              .array(z.string().meta({ description: "Card's BIN." }))
              .meta({ description: "The discount will be granted if the card's BIN is given." })
              .exactOptional(),
            shouldDistributeDiscountAmongMatchedItems: z
              .boolean()
              .meta({ description: 'Should distribute discount among matched items.' })
              .exactOptional(),
            skus: z
              .array(
                z
                  .object({
                    id: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
                  })
                  .meta({ description: 'Object with information of the SKU.' }),
              )
              .meta({
                description:
                  'Object composed by the SKUs that will activate or deactivate the campaign audience.',
              })
              .exactOptional(),
            skusAreInclusive: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
              })
              .exactOptional(),
            slasIds: z
              .array(z.string().meta({ description: 'Shipping method.' }))
              .meta({
                description:
                  'The discount will be granted if the shipping method is the same as the one given.',
              })
              .exactOptional(),
            stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
            storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
            totalValueCeling: z
              .number()
              .meta({ description: 'Maximum chart value to active the campaign audience.' })
              .exactOptional(),
            totalValueFloor: z
              .number()
              .meta({ description: 'Minimum chart value to active the campaign audience.' })
              .exactOptional(),
            totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
            totalValueMode: z
              .string()
              .meta({ description: 'Total chart value to active the campaign audience.' })
              .exactOptional(),
            totalValuePurchase: z
              .number()
              .meta({
                description:
                  'Total value a client must have in past orders to active the campaign audience.',
              })
              .exactOptional(),
            useNewProgressiveAlgorithm: z
              .boolean()
              .meta({ description: 'Use new progressive algorithm.' })
              .exactOptional(),
            zipCodeRanges: z
              .array(
                z
                  .object({
                    inclusive: z
                      .boolean()
                      .meta({
                        description: 'Defines if the zip code applies the campaign audience.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Zip code that applies the campaign audience.' }),
              )
              .meta({ description: 'Range of the zip code that applies the campaign audience.' })
              .exactOptional(),
          })
          .meta({ description: 'Object with information about the target audience.' }),
      )
      .meta({
        description:
          'Array that contains all target audience that the campaign audience will be valid.',
      })
      .exactOptional(),
  }),
})

export const getApiRnbPvtCouponHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(
    z
      .object({
        couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
        expirationIntervalPerUse: z
          .string()
          .meta({ description: 'Coupon expiration interval per use.' })
          .exactOptional(),
        isArchived: z
          .boolean()
          .meta({ description: 'Defines if the coupon is archived (`true`) or not (`false`).' })
          .exactOptional(),
        lastModifiedUtc: z
          .string()
          .meta({ description: 'Date and time of the last update of the coupon in UTC format.' })
          .exactOptional(),
        maxItemsPerClient: z
          .int()
          .meta({ description: 'Maximum items per client that the coupon can be applied.' })
          .exactOptional(),
        utmCampaign: z.string().meta({ description: 'UTM campaign code.' }).exactOptional(),
        utmSource: z.string().meta({ description: 'UTM source code.' }).exactOptional(),
      })
      .meta({ description: 'Object with information about the coupon.' }),
  ),
})

export const postApiRnbPvtCouponHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    couponCode: z.string().meta({ description: 'Coupon code.', examples: ['test'] }),
    expirationIntervalPerUse: z
      .string()
      .meta({ description: 'Coupon expiration interval per use.', examples: ['00:00:00'] }),
    isArchived: z
      .boolean()
      .meta({
        description: 'Defines if the coupon is archived (`true`) or not (`false`).',
        examples: [false],
      }),
    maxItemsPerClient: z
      .int()
      .meta({
        description: 'Maximum items per client that the coupon can be applied.',
        examples: [10],
      }),
    utmCampaign: z.string().meta({ description: 'UTM campaign code.', examples: ['coupon3'] }),
    utmSource: z.string().meta({ description: 'UTM source code.', examples: ['coupon3'] }),
  }),
  response: z.object({
    couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
    expirationIntervalPerUse: z
      .string()
      .meta({ description: 'Coupon expiration interval per use.' })
      .exactOptional(),
    isArchived: z
      .boolean()
      .meta({ description: 'Defines if the coupon is archived (`true`) or not (`false`).' })
      .exactOptional(),
    lastModifiedUtc: z
      .string()
      .meta({ description: 'Date and time of the last update of the coupon in UTC format.' })
      .exactOptional(),
    maxItemsPerClient: z
      .int()
      .meta({ description: 'Maximum items per client that the coupon can be applied.' })
      .exactOptional(),
    utmCampaign: z.string().meta({ description: 'UTM campaign code.' }).exactOptional(),
    utmSource: z.string().meta({ description: 'UTM source code.' }).exactOptional(),
  }),
})

export const postApiRnbPvtCouponIndexHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    couponCode: z.string().meta({ description: 'Coupon code.', examples: ['summersale10'] }),
    expirationIntervalPerUse: z
      .string()
      .meta({ description: 'Coupon expiration interval per use.', examples: ['00:00:00'] }),
    maxItemsPerClient: z
      .int()
      .meta({
        description: 'Maximum items per client that the coupon can be applied.',
        examples: [10],
      }),
    utmCampaign: z
      .string()
      .meta({ description: 'UTM campaign code.', examples: ['summer'] })
      .exactOptional(),
    utmSource: z.string().meta({ description: 'UTM source code.', examples: ['email'] }),
  }),
  response: z.object({
    couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
    expirationIntervalPerUse: z
      .string()
      .meta({ description: 'Coupon expiration interval per use.' })
      .exactOptional(),
    isArchived: z
      .boolean()
      .meta({ description: 'Defines if the coupon is archived (`true`) or not (`false`).' })
      .exactOptional(),
    lastModifiedUtc: z
      .string()
      .meta({ description: 'Date and time of the last update of the coupon in UTC format.' })
      .exactOptional(),
    maxItemsPerClient: z
      .int()
      .meta({ description: 'Maximum items per client that the coupon can be applied.' })
      .exactOptional(),
    utmCampaign: z.string().meta({ description: 'UTM campaign code.' }).exactOptional(),
    utmSource: z.string().meta({ description: 'UTM source code.' }).exactOptional(),
  }),
})

export const getApiRnbPvtCouponUsageCouponCodeHandler = defineHandler({
  param: z.object({ couponCode: z.string().meta({ examples: ['test'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
    hostName: z.string().meta({ description: 'Name of the store.' }).exactOptional(),
    profileUsages: z
      .object({
        profileId: z
          .object({
            orderUsage: z
              .array(
                z
                  .object({
                    orderId: z.string().meta({ description: 'Order ID.' }).exactOptional(),
                    usageDateUtc: z
                      .string()
                      .meta({
                        description:
                          'Date and time when the coupon was used in the order in UTC format.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Object with information about the order that the coupon was used.',
                  }),
              )
              .meta({ description: 'Array with all the orders that the coupon was used.' })
              .exactOptional(),
          })
          .meta({ description: 'Profile ID.' })
          .exactOptional(),
      })
      .meta({ description: 'Object with information where and when the coupon was used.' })
      .exactOptional(),
  }),
})

export const getApiRnbPvtCouponCouponCodeHandler = defineHandler({
  param: z.object({ couponCode: z.string().meta({ examples: ['promo10'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
    expirationIntervalPerUse: z
      .string()
      .meta({ description: 'Coupon expiration interval per use.' })
      .exactOptional(),
    isArchived: z
      .boolean()
      .meta({ description: 'Defines if the coupon is archived (`true`) or not (`false`).' })
      .exactOptional(),
    lastModifiedUtc: z
      .string()
      .meta({ description: 'Date and time of the last update of the coupon in UTC format.' })
      .exactOptional(),
    maxItemsPerClient: z
      .int()
      .meta({ description: 'Maximum items per client that the coupon can be applied.' })
      .exactOptional(),
    utmCampaign: z.string().meta({ description: 'UTM campaign code.' }).exactOptional(),
    utmSource: z.string().meta({ description: 'UTM source code.' }).exactOptional(),
  }),
})

export const postApiRnbPvtCouponsHandler = defineHandler({
  query: z.object({
    quantity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [10] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.object({
    couponCode: z.string().meta({ description: 'Coupon code.', examples: ['ctest'] }),
    expirationIntervalPerUse: z
      .string()
      .meta({ description: 'Coupon expiration interval per use.', examples: ['00:00:00'] }),
    maxItemsPerClient: z
      .int()
      .meta({
        description: 'Defines if the coupon is archived (`true`) or not (`false`).',
        examples: [1],
      }),
    utmCampaign: z.string().meta({ description: 'UTM campaign code.', examples: ['cupom3'] }),
    utmSource: z.string().meta({ description: 'UTM source code.', examples: ['cupom3'] }),
  }),
  response: z
    .array(z.string().meta({ description: 'Coupon code.' }))
    .meta({ description: 'Array with the generated coupon codes.' }),
})

export const postApiRnbPvtImportCalculatorConfigurationHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['text/csv'] }),
    accept: z.string().default('application/json'),
    'x-vtex-calculator-name': z.string().meta({ examples: ['Test'] }),
    'x-vtex-cumulative': z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    'x-vtex-cluster-operator': z
      .string()
      .meta({ examples: ['any'] })
      .exactOptional(),
    'x-vtex-cluster-expression': z
      .string()
      .meta({ examples: ['cluster_name=true'] })
      .exactOptional(),
    'x-vtex-start-date': z.string().meta({ examples: ['2020-08-18T16:00:00+3:00'] }),
    'x-vtex-end-date': z.string().meta({ examples: ['2020-08-18T16:30:00+3:00'] }),
    'x-vtex-accumulate-with-manual-prices': z.stringbool().meta({ examples: [false] }),
  }),
})

export const putApiRnbPvtImportCalculatorConfigurationPromotionIdHandler = defineHandler({
  param: z.object({
    promotionId: z.string().meta({ examples: ['dc6b6f59-ec2b-4a13-8490-0d1e0c53ddf9'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['text/csv'] }),
    accept: z.string().default('application/json'),
    'x-vtex-calculator-name': z.string().meta({ examples: ['Test'] }),
    'x-vtex-cumulative': z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    'x-vtex-cluster-operator': z
      .string()
      .meta({ examples: ['any'] })
      .exactOptional(),
    'x-vtex-cluster-expression': z
      .string()
      .meta({ examples: ['cluster_name=true'] })
      .exactOptional(),
    'x-vtex-start-date': z.string().meta({ examples: ['2020-08-18T16:00:00+3:00'] }),
    'x-vtex-end-date': z.string().meta({ examples: ['2020-08-18T16:30:00+3:00'] }),
    'x-vtex-accumulate-with-manual-prices': z.stringbool().meta({ examples: [false] }),
  }),
})

export const postApiRnbPvtMultipleCouponsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.array(
    z.object({
      couponConfiguration: z
        .object({
          couponCode: z.string().meta({ description: 'Coupon code.', examples: ['test'] }),
          expirationIntervalPerUse: z
            .string()
            .meta({ description: 'Coupon expiration interval per use.', examples: ['00:00:00'] }),
          isArchived: z
            .boolean()
            .meta({
              description: 'Defines if the coupon is archived (`true`) or not (`false`).',
              examples: [false],
            })
            .exactOptional(),
          maxItemsPerClient: z
            .int()
            .meta({
              description: 'Maximum items per client that the coupon can be applied.',
              examples: [10],
            }),
          utmCampaign: z.string().meta({ description: 'utmCampaign code.', examples: [''] }),
          utmSource: z.string().meta({ description: 'utmSource code.', examples: ['coupon3'] }),
        })
        .meta({
          description: 'Object that contains all coupon configuration.',
          examples: [
            {
              couponCode: 'test',
              expirationIntervalPerUse: '00:00:00',
              maxItemsPerClient: 10,
              utmCampaign: '',
              utmSource: 'coupon3',
            },
          ],
        }),
      quantity: z
        .int()
        .meta({
          description:
            'Quantity of coupons created. The value must be a minimum of `1` and at maximum `1000`. If the amount is `1`, the coupon code will be the value of the `couponCode` parameter. If the value is greater than `1`, the coupon code will receive a random suffix.',
          examples: [1],
        }),
    }),
  ),
  response: z
    .array(z.string().meta({ description: 'Coupon code.', examples: ['promobf'] }))
    .meta({ description: 'Array with the coupon codes that were created.' }),
})

export const getApiRnbPvtTaxesCalculatorconfigurationHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.object({
    archivedItems: z
      .array(z.string().meta({ description: 'Archived item.' }))
      .meta({ description: 'Archived items.' })
      .exactOptional(),
    disabledItems: z
      .array(z.string().meta({ description: 'Disabled item.' }))
      .meta({ description: 'Disabled items.' })
      .exactOptional(),
    items: GetTaxesSchema.exactOptional(),
    limitConfiguration: z
      .object({
        activesCount: z.int().meta({ description: 'Actives count.' }).exactOptional(),
        limit: z.int().meta({ description: 'Limit.' }).exactOptional(),
      })
      .meta({ description: 'Limit configuration.' })
      .exactOptional(),
  }),
})

export const postApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationHandler =
  defineHandler({
    param: z.object({
      idCalculatorConfiguration: z
        .string()
        .meta({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
    }),
    header: z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  })

export const postApiRnbPvtUnarchiveCouponCouponCodeHandler = defineHandler({
  param: z.object({ couponCode: z.string().meta({ examples: ['test'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.string().meta({ description: 'Coupon code.' }),
})

export const postPriceSheetHandler = defineHandler({
  query: z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.array(SavepriceRequestSchema).meta({ description: '' }),
})

export const getPriceSheetAllPagePageSizeHandler = defineHandler({
  param: z.object({ page: z.string(), pageSize: z.string() }),
  query: z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postPriceSheetContextHandler = defineHandler({
  query: z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: PricebycontextRequestSchema,
})

export const getPriceSheetSkuIdHandler = defineHandler({
  param: z.object({ skuId: z.string() }),
  query: z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const deletePriceSheetSkuIdHandler = defineHandler({
  param: z.object({ skuId: z.string() }),
  query: z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getPriceSheetSkuIdTradePolicyHandler = defineHandler({
  param: z.object({ skuId: z.string(), tradePolicy: z.string() }),
  query: z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const postPubBundlesHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: CalculatediscountsandtaxesBundlesRequestSchema,
})
