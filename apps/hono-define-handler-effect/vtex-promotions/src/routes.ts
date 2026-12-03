import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ParamSchema = Schema.Struct({ name: Schema.String, value: Schema.String }).annotate({
  jsonSchemaExamples: [{ name: 'Seller@CatalogSystem', value: '1' }],
})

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
}).annotate({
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

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const CalculatediscountsandtaxesBundlesRequestSchema = Schema.Struct({
  isShoppingCart: Schema.Boolean,
  items: Schema.Array(ItemSchema).annotate({ description: '' }),
  origin: Schema.String,
  params: Schema.Array(ParamSchema).annotate({ description: '' }),
  profileId: Schema.String,
  salesChannel: Schema.String,
}).annotate({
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
).annotate({ description: 'Array with promotions.' })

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
).annotate({ description: 'Array with taxes.' })

export type GetTaxes = Schema.Schema.Type<typeof GetTaxesSchema>

export const PricebycontextRequestSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  itemId: Schema.Number.check(Schema.isInt32()),
  salesChannel: Schema.Number.check(Schema.isInt32()),
  sellerId: Schema.String,
  validFrom: Schema.String,
  validTo: Schema.String,
}).annotate({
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

export type PricebycontextRequest = Schema.Schema.Type<typeof PricebycontextRequestSchema>

export const SavepriceRequestSchema = Schema.Struct({
  itemId: Schema.Number.check(Schema.isInt32()),
  listPrice: Schema.Number.check(Schema.isInt32()),
  price: Schema.Number.check(Schema.isInt32()),
  salesChannel: Schema.Number.check(Schema.isInt32()),
  sellerId: Schema.Number.check(Schema.isInt32()),
  validFrom: Schema.String,
  validTo: Schema.String,
}).annotate({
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

export type SavepriceRequest = Schema.Schema.Type<typeof SavepriceRequestSchema>

export const UsagenotificationRequestSchema = Schema.Struct({
  accountId: Schema.String,
  calculatorIds: Schema.Array(Schema.String).annotate({ description: '' }),
  coupon: Schema.String,
  itemsCount: Schema.Number.check(Schema.isInt32()),
  orderId: Schema.String,
  profileId: Schema.String,
  used: Schema.Boolean,
}).annotate({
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

export type UsagenotificationRequest = Schema.Schema.Type<typeof UsagenotificationRequestSchema>

export const ZipCodeRangeSchema = Schema.Struct({ inclusive: Schema.Boolean }).annotate({
  jsonSchemaExamples: [{ inclusive: true }],
})

export type ZipCodeRange = Schema.Schema.Type<typeof ZipCodeRangeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiRnbPubNotificationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UsagenotificationRequestSchema),
})

export const getApiRnbPvtArchiveBenefitsCalculatorConfigurationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ items: Schema.optionalKey(GetPromotionsSchema) }).annotate({
      description: 'Response object.',
    }),
  ),
})

export const postApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        idCalculatorConfiguration: Schema.String.annotate({
          jsonSchemaExamples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
        }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  })

export const getApiRnbPvtArchiveCouponCouponCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['promo10'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      couponCode: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon code.' })),
      expirationIntervalPerUse: Schema.optionalKey(
        Schema.String.annotate({ description: 'Coupon expiration interval per use.' }),
      ),
      isArchived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the coupon is archived (`true`) or not (`false`).',
        }),
      ),
      lastModifiedUtc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date and time of the last update of the coupon in UTC format.',
        }),
      ),
      maxItemsPerClient: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum items per client that the coupon can be applied.',
        }),
      ),
      utmCampaign: Schema.optionalKey(
        Schema.String.annotate({ description: 'UTM campaign code.' }),
      ),
      utmSource: Schema.optionalKey(Schema.String.annotate({ description: 'UTM source code.' })),
    }),
  ),
})

export const postApiRnbPvtArchiveCouponCouponCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['test'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({ description: 'Coupon code of the archived coupon.' }),
  ),
})

export const getApiRnbPvtArchiveTaxesCalculatorConfigurationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ items: Schema.optionalKey(GetTaxesSchema) }).annotate({
      description: 'Response object.',
    }),
  ),
})

export const getApiRnbPvtBenefitsCalculatorconfigurationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      archivedItems: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Archived item.' })).annotate({
          description: 'Archived items.',
        }),
      ),
      disabledItems: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: 'Disabled items.' }),
      ),
      items: Schema.optionalKey(GetPromotionsSchema),
      limitConfiguration: Schema.optionalKey(
        Schema.Struct({
          activesCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Actives count.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Limit.' }),
          ),
        }).annotate({ description: 'Limit configuration.' }),
      ),
      limitConfigurationMaxPrice: Schema.optionalKey(
        Schema.Struct({
          activesCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Actives count.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Limit.' }),
          ),
        }).annotate({ description: 'Limit configuration max price.' }),
      ),
    }),
  ),
})

export const postApiRnbPvtCalculatorconfigurationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      absoluteShippingDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Maximum shipping value.', jsonSchemaExamples: [0] }),
      ),
      accumulateWithManualPrice: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
          jsonSchemaExamples: [false],
        }),
      ),
      activateGiftsMultiplier: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If set as `true`, it activates gifts Multiplier.',
          jsonSchemaExamples: [false],
        }),
      ),
      activeDaysOfWeek: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Day of the week that the Promotion or Tax will be valid.',
            jsonSchemaExamples: ['Monday'],
          }),
        ).annotate({
          description: 'Defines which days of the week the Promotion or Tax will applied.',
        }),
      ),
      affiliates: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Affiliate ID.', jsonSchemaExamples: ['1'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Affiliate Name.',
                jsonSchemaExamples: ['Amazon'],
              }),
            ),
          }).annotate({ description: 'Object with information of the affiliate.' }),
        ).annotate({
          description:
            'Marketplace order identifier. The discount will apply to selected affiliates.',
        }),
      ),
      applyToAllShippings: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Promotion or Tax will be applied to all kind of shipping.',
          jsonSchemaExamples: [false],
        }),
      ),
      areSalesChannelIdsExclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `false`, this Promotion or Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Promotion or Tax not to be applied.',
          jsonSchemaExamples: [false],
        }),
      ),
      beginDateUtc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Promotion or Tax Begin Date (UTC).',
          jsonSchemaExamples: ['2020-05-01T18:47:15.89Z'],
        }),
      ),
      brands: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Brand ID.', jsonSchemaExamples: ['1'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Brand Name.',
                jsonSchemaExamples: ['Brand (1)'],
              }),
            ),
          }).annotate({ description: 'Object with information of the brand.' }),
        ).annotate({
          description:
            'Object composed by the brands that will activate or deactivate the Promotion or Tax.',
        }),
      ),
      brandsAreInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this Promotion or Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Promotion or Tax not to be applied.',
          jsonSchemaExamples: [true],
        }),
      ),
      campaigns: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Campaign Audiences that activate this Promotion or Tax.',
          jsonSchemaExamples: [['Campaign Audience test']],
        }),
      ),
      cardIssuers: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      categories: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Category ID.', jsonSchemaExamples: ['1'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Category Name.',
                jsonSchemaExamples: ['Vinhos Tintos (1)'],
              }),
            ),
          }).annotate({ description: 'Object with information of the category.' }),
        ).annotate({
          description:
            'Object composed by the categories that will activate or deactivate the Promotion or Tax.',
        }),
      ),
      categoriesAreInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this Promotion or Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Promotion or Tax not to be applied.',
          jsonSchemaExamples: [true],
        }),
      ),
      clusterExpressions: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Cluster expression.',
            jsonSchemaExamples: ['birthday=true'],
          }),
        ).annotate({ description: 'An expression to use with clusters.' }),
      ),
      collections: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Collection ID.', jsonSchemaExamples: ['1'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Collection Name.',
                jsonSchemaExamples: ['Collection (1)'],
              }),
            ),
          }).annotate({ description: 'Object with information of the collection.' }),
        ).annotate({
          description:
            'Object composed by the collections that will activate or deactivate the Promotion or Tax.',
        }),
      ),
      collections1BuyTogether: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'Collection ID.', jsonSchemaExamples: ['1'] }),
        ).annotate({
          description:
            'Collections that will generate the Promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
        }),
      ),
      collections2BuyTogether: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      collectionsIsInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this Promotion or Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Promotion or Tax not to be applied.',
          jsonSchemaExamples: [false],
        }),
      ),
      compareListPriceAndPrice: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the **List Price** and **Price** are the same.',
          jsonSchemaExamples: [false],
        }),
      ),
      conditionsIds: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'Condition ID.', jsonSchemaExamples: ['1'] }),
        ).annotate({ description: 'Array with conditions IDs.' }),
      ),
      coupon: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      cumulative: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Defines if a Promotion or Tax can accumulate with another one. (`true`) or not (`false`).',
          jsonSchemaExamples: [false],
        }),
      ),
      daysAgoOfPurchases: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of days that are considered to add the purchase history.',
          jsonSchemaExamples: [0],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Internal description of the Promotion or Tax.',
          jsonSchemaExamples: ['Description of the promotion.'],
        }),
      ),
      disableDeal: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
      discountType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The type of discount that will apply to the promotion.',
          jsonSchemaExamples: ['percentual'],
        }),
      ),
      enableBuyTogetherPerSku: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable **Buy Together** per SKU.',
          jsonSchemaExamples: [false],
        }),
      ),
      endDateUtc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Promotion or Tax End Date (UTC).',
          jsonSchemaExamples: ['2020-05-01T18:47:15.89Z'],
        }),
      ),
      firstBuyIsProfileOptimistic: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Applies the discount even if the user is not logged.',
          jsonSchemaExamples: [false],
        }),
      ),
      giftListTypes: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Gift List Type.',
            jsonSchemaExamples: ['Gift SKU'],
          }),
        ).annotate({ description: 'Gifts List Type.' }),
      ),
      idCalculatorConfiguration: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Promotion ID or Tax ID.',
          jsonSchemaExamples: ['ba087fa9-8587-44b3-8ef1-ade8d053e9e9'],
        }),
      ),
      idSeller: Schema.optionalKey(
        Schema.String.annotate({ description: 'Seller Name.', jsonSchemaExamples: ['1'] }),
      ),
      idSellerIsInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this Promotion or Tax will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this Promotion or Tax not to be applied.',
          jsonSchemaExamples: [false],
        }),
      ),
      idsSalesChannel: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Trade Policy ID.',
            jsonSchemaExamples: ['Principal'],
          }),
        ).annotate({ description: 'List of Trade Policies that activate this Promotion or Tax.' }),
      ),
      installment: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
      ),
      isActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set as `true` the Promotion or Tax is activated. If set as `false` the Promotion or Tax is deactivated.',
          jsonSchemaExamples: [true],
        }),
      ),
      isArchived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set as `true` the Promotion or Tax is archived. If set as `false` the Promotion or Tax is not archived.',
          jsonSchemaExamples: [false],
        }),
      ),
      isDifferentListPriceAndPrice: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Applies the Promotion or Tax only if the list price and price is different.',
          jsonSchemaExamples: [false],
        }),
      ),
      isFeatured: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Insert a flag with the promotion name used in the product's window display and page.",
          jsonSchemaExamples: [true],
        }),
      ),
      isFirstBuy: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Applies the discount only if it's a first buy.",
          jsonSchemaExamples: [false],
        }),
      ),
      isMinMaxInstallments: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Set if the Promotion or Tax will be applied considering a minimum and maximum values for installments.',
          jsonSchemaExamples: [false],
        }),
      ),
      isSlaSelected: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Applies selected discount only when one of the defined shipping method is selected by the customer.',
          jsonSchemaExamples: [false],
        }),
      ),
      itemMaxPrice: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Maximum price of the item.',
          jsonSchemaExamples: [0],
        }),
      ),
      itemMinPrice: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Minimum price of the item.',
          jsonSchemaExamples: [0],
        }),
      ),
      lastModified: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date when the Promotion or Tax was last modified.',
          jsonSchemaExamples: ['2021-02-23T20:58:38.7963862Z'],
        }),
      ),
      listSku1BuyTogether: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'SKU first list for the promotion **Buy Together**.',
          jsonSchemaExamples: [['SKU']],
        }),
      ),
      listSku2BuyTogether: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'SKU second list for the promotion **Buy Together**.',
          jsonSchemaExamples: [['SKU']],
        }),
      ),
      marketingTags: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Promotion or Tax Marketing tag.',
            jsonSchemaExamples: ['MKT1'],
          }),
        ).annotate({ description: 'Promotion or Tax Marketing tags.' }),
      ),
      marketingTagsAreNotInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `false`, this Promotion or Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Promotion or Tax not to be applied.',
          jsonSchemaExamples: [false],
        }),
      ),
      maxInstallment: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum value for installment.',
          jsonSchemaExamples: [0],
        }),
      ),
      maxNumberOfAffectedItems: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The maximum number of affected items for a promotion.',
          jsonSchemaExamples: [0],
        }),
      ),
      maxNumberOfAffectedItemsGroupKey: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The maximum number of affected items by group key for a promotion.',
          jsonSchemaExamples: ['perCart'],
        }),
      ),
      maxPricesPerItems: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      maxUsage: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Defines how many times the Promotion or Tax can be used.',
          jsonSchemaExamples: [0],
        }),
      ),
      maxUsagePerClient: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Defines if the promotion can be used multiple times per client.',
          jsonSchemaExamples: [0],
        }),
      ),
      maximumUnitPriceDiscount: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The maximum price for each item of the purchase will be the price set up.',
          jsonSchemaExamples: [0],
        }),
      ),
      merchants: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      minInstallment: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Minimum value for installment.',
          jsonSchemaExamples: [0],
        }),
      ),
      minimumQuantityBuyTogether: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Minimum quantity for **Buy Together** promotion.',
          jsonSchemaExamples: [0],
        }),
      ),
      multipleUsePerClient: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the promotion can be used multiple times per client.',
          jsonSchemaExamples: [false],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Promotion name or Tax name.',
          jsonSchemaExamples: ['Promoção Social Seller'],
        }),
      ),
      newOffset: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'New time offset from UTC in seconds.',
          jsonSchemaExamples: [-3],
        }),
      ),
      nominalDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Exact discount to be applied for the total purchase value.',
          jsonSchemaExamples: [0],
        }),
      ),
      nominalRewardValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Nominal value for rewards program.',
          jsonSchemaExamples: [0],
        }),
      ),
      nominalShippingDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Exact discount to be applied for the shipping value.',
          jsonSchemaExamples: [0],
        }),
      ),
      nominalTax: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Nominal Tax.', jsonSchemaExamples: [0] }),
      ),
      offset: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Time offset from UTC in seconds.',
          jsonSchemaExamples: [-3],
        }),
      ),
      orderStatusRewardValue: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Order status reward value.',
          jsonSchemaExamples: ['invoiced'],
        }),
      ),
      origin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Origin of the Promotion or Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
          jsonSchemaExamples: ['marketplace'],
        }),
      ),
      paymentsMethods: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Payment Method ID.',
                jsonSchemaExamples: ['2'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Payment Method Name.',
                jsonSchemaExamples: ['Visa (2)'],
              }),
            ),
          }).annotate({ description: 'Object with information of the Payment Method.' }),
        ).annotate({
          description:
            'Array composed by all the Payments Methods that activate this Promotion or Tax.',
        }),
      ),
      paymentsRules: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      percentualDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Percentage discount to be applied for total purchase value.',
          jsonSchemaExamples: [10],
        }),
      ),
      percentualDiscountValueList: Schema.optionalKey(
        Schema.Array(
          Schema.Number.annotate({
            description: 'Percentual discount value.',
            jsonSchemaExamples: [10],
          }),
        ).annotate({ description: 'Percentual discount value list.' }),
      ),
      percentualDiscountValueList1: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
          jsonSchemaExamples: [0],
        }),
      ),
      percentualDiscountValueList2: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Equivalent to `percentualDiscountValueList1`.',
          jsonSchemaExamples: [0],
        }),
      ),
      percentualRewardValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Percentage value for rewards program.',
          jsonSchemaExamples: [0],
        }),
      ),
      percentualShippingDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Percentage discount to be applied for shipping value.',
          jsonSchemaExamples: [0],
        }),
      ),
      percentualTax: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Percentual Tax over purchase total value.',
          jsonSchemaExamples: [0],
        }),
      ),
      products: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product ID.', jsonSchemaExamples: ['1'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Product Name.',
                jsonSchemaExamples: ['Vinho (1)'],
              }),
            ),
          }).annotate({ description: 'Object with information of the product.' }),
        ).annotate({
          description:
            'Object composed by the products that will activate or deactivate the Promotion or Tax.',
        }),
      ),
      productsAreInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this Promotion or Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Promotion or Tax not to be applied.',
          jsonSchemaExamples: [true],
        }),
      ),
      productsSpecifications: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      quantityToAffectBuyTogether: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Quantity to affect **Buy Together** promotion.',
          jsonSchemaExamples: [0],
        }),
      ),
      rebatePercentualDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Percentual Shipping Discount Value.',
          jsonSchemaExamples: [0],
        }),
      ),
      restrictionsBins: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: "Card's BIN.", jsonSchemaExamples: ['1234'] }),
        ).annotate({ description: "The discount will be granted if the card's BIN is given." }),
      ),
      shippingPercentualTax: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Shipping Percentual Tax over purchase total value.',
          jsonSchemaExamples: [0],
        }),
      ),
      shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Should distribute discount among matched items.',
          jsonSchemaExamples: [false],
        }),
      ),
      skus: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['1'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'SKU Name.',
                jsonSchemaExamples: ['Vinho tinto (1)'],
              }),
            ),
          }).annotate({ description: 'Object with information of the SKU.' }),
        ).annotate({
          description:
            'Object composed by the SKUs that will activate or deactivate the Promotion or Tax.',
        }),
      ),
      skusAreInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this Promotion or Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Promotion or Tax not to be applied.',
          jsonSchemaExamples: [true],
        }),
      ),
      skusGift: Schema.optionalKey(
        Schema.Struct({
          gifts: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Array with SKU Gifts IDs.',
              jsonSchemaExamples: [['SKU']],
            }),
          ),
          quantitySelectable: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Quantity of SKU Gifts.',
              jsonSchemaExamples: [0],
            }),
          ),
        }).annotate({
          description: 'SKU Gift Object. Total discount on the product value set as a gift.',
        }),
      ),
      slasIds: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Shipping method.',
            jsonSchemaExamples: ['Express'],
          }),
        ).annotate({
          description:
            'The discount will be granted if the shipping method is the same as the one given.',
        }),
      ),
      stores: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      storesAreInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
      ),
      totalValueCeling: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Maximum chart value to activate the Promotion or Tax.',
          jsonSchemaExamples: [0],
        }),
      ),
      totalValueFloor: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Minimum chart value to activate the Promotion or Tax.',
          jsonSchemaExamples: [0],
        }),
      ),
      totalValueIncludeAllItems: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
      ),
      totalValueMode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
          jsonSchemaExamples: ['IncludeMatchedItems'],
        }),
      ),
      totalValuePurchase: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Total value a client must have in past orders to activate the Promotion or Tax.',
          jsonSchemaExamples: [0],
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
          jsonSchemaExamples: ['regular'],
        }),
      ),
      useNewProgressiveAlgorithm: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Use new progressive algorithm.',
          jsonSchemaExamples: [false],
        }),
      ),
      utmCampaign: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Coupon utmCampaign code.',
          jsonSchemaExamples: ['testSource'],
        }),
      ),
      utmSource: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Coupon utmSource code.',
          jsonSchemaExamples: ['testSource'],
        }),
      ),
      zipCodeRanges: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            inclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines if the zip code applies the promotion.',
                jsonSchemaExamples: [false],
              }),
            ),
          }).annotate({ description: 'Zip code that applies the promotion.' }),
        ).annotate({ description: 'Range of the zip code that applies the promotion.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      absoluteShippingDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Maximum shipping value.' }),
      ),
      accumulateWithManualPrice: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
        }),
      ),
      activateGiftsMultiplier: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If set as `true`, it activates gifts Multiplier.',
        }),
      ),
      activeDaysOfWeek: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Day of the week that the promotion will be valid.',
          }),
        ).annotate({ description: 'Defines which days of the week the promotion will applied.' }),
      ),
      affiliates: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Affiliate ID.' })),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Affiliate Name.' })),
          }).annotate({ description: 'Object with information of the affiliate.' }),
        ).annotate({
          description:
            'Marketplace order identifier. The discount will apply to selected affiliates.',
        }),
      ),
      applyToAllShippings: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Promotion will be applied to all kind of shipping.',
        }),
      ),
      areSalesChannelIdsExclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
        }),
      ),
      beginDateUtc: Schema.optionalKey(
        Schema.String.annotate({ description: 'Promotion Begin Date (UTC).' }),
      ),
      brands: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Brand ID.' })),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Brand Name.' })),
          }).annotate({ description: 'Object with information of the brand.' }),
        ).annotate({
          description:
            'Object composed by the brands that will activate or deactivate the promotion.',
        }),
      ),
      brandsAreInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
        }),
      ),
      campaigns: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Campaign Audiences that activate this promotion.',
        }),
      ),
      cardIssuers: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      categories: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Category ID.' })),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Category Name.' })),
          }).annotate({ description: 'Object with information of the category.' }),
        ).annotate({
          description:
            'Object composed by the categories that will activate or deactivate the promotion.',
        }),
      ),
      categoriesAreInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
        }),
      ),
      clusterExpressions: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Cluster expression.' })).annotate({
          description: 'An expression to use with clusters.',
        }),
      ),
      collections: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Collection ID.' })),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Collection Name.' })),
          }).annotate({ description: 'Object with information of the collection.' }),
        ).annotate({
          description:
            'Object composed by the collections that will activate or deactivate the promotion.',
        }),
      ),
      collections1BuyTogether: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Collection ID.' })).annotate({
          description:
            'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
        }),
      ),
      collections2BuyTogether: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      collectionsIsInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
        }),
      ),
      compareListPriceAndPrice: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the **List Price** and **Price** are the same.',
        }),
      ),
      conditionsIds: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Condition ID.' })).annotate({
          description: 'Array with conditions IDs.',
        }),
      ),
      coupon: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      cumulative: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Defines if a promotion can accumulate with another one. (`true`) or not (`false`).',
        }),
      ),
      daysAgoOfPurchases: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of days that are considered to add the purchase history.',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Promotion internal description.' }),
      ),
      disableDeal: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
      discountType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The type of discount that will apply to the promotion.',
        }),
      ),
      enableBuyTogetherPerSku: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable **Buy Together** per SKU.' }),
      ),
      endDateUtc: Schema.optionalKey(
        Schema.String.annotate({ description: 'Promotion End Date (UTC).' }),
      ),
      firstBuyIsProfileOptimistic: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Applies the discount even if the user is not logged.',
        }),
      ),
      giftListTypes: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Gift List Type.' })).annotate({
          description: 'Gifts List Type.',
        }),
      ),
      idCalculatorConfiguration: Schema.optionalKey(
        Schema.String.annotate({ description: 'Promotion ID.' }),
      ),
      idSeller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller Name.' })),
      idSellerIsInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this promotion will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
        }),
      ),
      idsSalesChannel: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Trade Policy ID.' })).annotate({
          description: 'List of Trade Policies that activate this promotion.',
        }),
      ),
      installment: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
      ),
      isActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set as `true` the Promotion is activated. If set as `false` the Promotion is deactivated.',
        }),
      ),
      isArchived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
        }),
      ),
      isDifferentListPriceAndPrice: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Applies the promotion only if the list price and price is different.',
        }),
      ),
      isFeatured: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Insert a flag with the promotion name used in the product's window display and page.",
        }),
      ),
      isFirstBuy: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "Applies the discount only if it's a first buy." }),
      ),
      isMinMaxInstallments: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Set if the promotion will be applied considering a minimum and maximum values for installments.',
        }),
      ),
      isSlaSelected: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Applies selected discount only when one of the defined shipping method is selected by the customer.',
        }),
      ),
      itemMaxPrice: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Maximum price of the item.' }),
      ),
      itemMinPrice: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Minimum price of the item.' }),
      ),
      lastModified: Schema.optionalKey(
        Schema.String.annotate({ description: 'When the Promotion was last modified.' }),
      ),
      listSku1BuyTogether: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'SKU first list for the promotion **Buy Together**.',
        }),
      ),
      listSku2BuyTogether: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'SKU second list for the promotion **Buy Together**.',
        }),
      ),
      marketingTags: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Promotion Marketing tag.' })).annotate({
          description: 'Promotion Marketing tags.',
        }),
      ),
      marketingTagsAreNotInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `false`, this promotion will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this promotion not to be applied.',
        }),
      ),
      maxInstallment: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum value for installment.',
        }),
      ),
      maxNumberOfAffectedItems: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The maximum number of affected items for a promotion.',
        }),
      ),
      maxNumberOfAffectedItemsGroupKey: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The maximum number of affected items by group key for a promotion.',
        }),
      ),
      maxPricesPerItems: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      maxUsage: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Defines how many times the promotion can be used.',
        }),
      ),
      maxUsagePerClient: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Defines if the promotion can be used multiple times per client.',
        }),
      ),
      maximumUnitPriceDiscount: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The maximum price for each item of the purchase will be the price set up.',
        }),
      ),
      merchants: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      minInstallment: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Minimum value for installment.',
        }),
      ),
      minimumQuantityBuyTogether: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Minimum quantity for **Buy Together** promotion.',
        }),
      ),
      multipleUsePerClient: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the promotion can be used multiple times per client.',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Promotion Name.' })),
      newOffset: Schema.optionalKey(
        Schema.Number.annotate({ description: 'New time offset from UTC in seconds.' }),
      ),
      nominalDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Exact discount to be applied for the total purchase value.',
        }),
      ),
      nominalRewardValue: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Nominal value for rewards program.' }),
      ),
      nominalShippingDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Exact discount to be applied for the shipping value.',
        }),
      ),
      nominalTax: Schema.optionalKey(Schema.Number.annotate({ description: 'Nominal Tax.' })),
      offset: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Time offset from UTC in seconds.',
        }),
      ),
      orderStatusRewardValue: Schema.optionalKey(
        Schema.String.annotate({ description: 'Order status reward value.' }),
      ),
      origin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Origin of the promotion, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
        }),
      ),
      paymentsMethods: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Payment Method ID.' })),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Payment Method Name.' }),
            ),
          }).annotate({ description: 'Object with information of the Payment Method.' }),
        ).annotate({ description: 'Array composed by all the Payments Methods.' }),
      ),
      paymentsRules: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      percentualDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Percentage discount to be applied for total purchase value.',
        }),
      ),
      percentualDiscountValueList: Schema.optionalKey(
        Schema.Array(
          Schema.Number.annotate({ description: 'Percentual discount value.' }),
        ).annotate({ description: 'Percentual discount value list.' }),
      ),
      percentualDiscountValueList1: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
        }),
      ),
      percentualDiscountValueList2: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Equivalent to `percentualDiscountValueList1`.' }),
      ),
      percentualRewardValue: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Percentage value for rewards program.' }),
      ),
      percentualShippingDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Percentage discount to be applied for shipping value.',
        }),
      ),
      percentualTax: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Percentual Tax over purchase total value.' }),
      ),
      products: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Product Name.' })),
          }).annotate({ description: 'Object with information of the product.' }),
        ).annotate({
          description:
            'Object composed by the products that will activate or deactivate the promotion.',
        }),
      ),
      productsAreInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
        }),
      ),
      productsSpecifications: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      quantityToAffectBuyTogether: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Quantity to affect **Buy Together** promotion.',
        }),
      ),
      rebatePercentualDiscountValue: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Percentual Shipping Discount Value.' }),
      ),
      restrictionsBins: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: "Card's BIN." })).annotate({
          description: "The discount will be granted if the card's BIN is given.",
        }),
      ),
      shippingPercentualTax: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Shipping Percentual Tax over purchase total value.',
        }),
      ),
      shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Should distribute discount among matched items.' }),
      ),
      skus: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Name.' })),
          }).annotate({ description: 'Object with information of the SKU.' }),
        ).annotate({
          description:
            'Object composed by the SKUs that will activate or deactivate the promotion.',
        }),
      ),
      skusAreInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
        }),
      ),
      skusGift: Schema.optionalKey(
        Schema.Struct({
          gifts: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Array with SKU Gifts IDs.',
            }),
          ),
          quantitySelectable: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity of SKU Gifts.' }),
          ),
        }).annotate({
          description: 'SKU Gift Object. Total discount on the product value set as a gift.',
        }),
      ),
      slasIds: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Shipping method.' })).annotate({
          description:
            'The discount will be granted if the shipping method is the same as the one given.',
        }),
      ),
      stores: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
      ),
      storesAreInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
      ),
      totalValueCeling: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Maximum chart value to activate the promotion.' }),
      ),
      totalValueFloor: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Minimum chart value to activate the promotion.' }),
      ),
      totalValueIncludeAllItems: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
      ),
      totalValueMode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
        }),
      ),
      totalValuePurchase: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Total value a client must have in past orders to active the promotion.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
        }),
      ),
      useNewProgressiveAlgorithm: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Use new progressive algorithm.' }),
      ),
      utmCampaign: Schema.optionalKey(
        Schema.String.annotate({ description: 'Coupon utmCampaign code.' }),
      ),
      utmSource: Schema.optionalKey(
        Schema.String.annotate({ description: 'Coupon utmSource code.' }),
      ),
      zipCodeRanges: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Range of the zip code that applies the promotion.',
        }),
      ),
    }),
  ),
})

export const getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idCalculatorConfiguration: Schema.String.annotate({
        jsonSchemaExamples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiRnbPvtCampaignConfigurationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        beginDateUtc: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Start date of the campaign audience in UTC format.',
          }),
        ),
        endDateUtc: Schema.optionalKey(
          Schema.String.annotate({
            description: 'End date of the campaign audience in UTC format.',
          }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'Campaign audience ID.' })),
        isActive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
          }),
        ),
        isAndOperator: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
          }),
        ),
        isArchived: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
          }),
        ),
        lastModified: Schema.optionalKey(
          Schema.Struct({
            dateUtc: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Date of the most recent update in UTC format.',
              }),
            ),
            user: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Email of the user who updated the campaign audience for the latest time.',
              }),
            ),
          }).annotate({
            description:
              'Object with information about the most recent update of the campaign audience.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Campaign audience name.' }),
        ),
        targetConfigurations: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              affiliates: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Affiliate ID.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Affiliate Name.' }),
                    ),
                  }).annotate({ description: 'Object with information of the affiliate.' }),
                ).annotate({
                  description:
                    'Marketplace order identifier. The discount will apply to selected affiliates.',
                }),
              ),
              areSalesChannelIdsExclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Defines if the trade policy IDs are exclusive.',
                }),
              ),
              brands: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Brand ID.' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Brand Name.' }),
                    ),
                  }).annotate({ description: 'Object with information of the brand.' }),
                ).annotate({
                  description:
                    'Object composed by the brands that will activate or deactivate the campaign audience.',
                }),
              ),
              brandsAreInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                }),
              ),
              campaigns: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'Campaign Audiences that activate this promotion.',
                }),
              ),
              cardIssuers: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
              ),
              categories: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Category ID.' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Category Name.' }),
                    ),
                  }).annotate({ description: 'Object with information of the category.' }),
                ).annotate({
                  description:
                    'Object composed by the categories that will activate or deactivate the campaign audience.',
                }),
              ),
              categoriesAreInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                }),
              ),
              clusterExpressions: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Cluster expression.' }),
                ).annotate({ description: 'An expression to use with clusters.' }),
              ),
              clusterOperator: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaDeprecated: true }),
              ),
              collections: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Collection ID.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Collection Name.' }),
                    ),
                  }).annotate({ description: 'Object with information of the collection.' }),
                ).annotate({
                  description:
                    'Object composed by the collections that will activate or deactivate the campaign audience.',
                }),
              ),
              collections1BuyTogether: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ description: 'Collection ID.' })).annotate({
                  description:
                    'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                }),
              ),
              collections2BuyTogether: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
              ),
              collectionsIsInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                }),
              ),
              compareListPriceAndPrice: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If the **List Price** and **Price** are the same.',
                }),
              ),
              coupon: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
              ),
              daysAgoOfPurchases: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of days that are considered to add the purchase history.',
                }),
              ),
              enableBuyTogetherPerSku: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable **Buy Together** per SKU.' }),
              ),
              featured: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Defines if the target audience is featured (`true`) or not (`false`).',
                }),
              ),
              firstBuyIsProfileOptimistic: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Applies the discount even if the user is not logged.',
                }),
              ),
              giftListTypes: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ description: 'Gift List Type.' })).annotate({
                  description: 'Gifts List Type.',
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Target audience ID.' }),
              ),
              idSellerIsInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Defines if at least one of the sellers must be valid to active the campaign audience.',
                }),
              ),
              idsSalesChannel: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ description: 'Trade policy ID.' })).annotate({
                  description:
                    'Array with all the trade policies that activate the campaign audience.',
                }),
              ),
              installment: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
              ),
              isDifferentListPriceAndPrice: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Applies the campaign audience only if the list price and price is different.',
                }),
              ),
              isFirstBuy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "Applies the discount only if it's a first buy.",
                }),
              ),
              isMinMaxInstallments: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                }),
              ),
              isSlaSelected: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                }),
              ),
              itemMaxPrice: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Maximum price of the item.' }),
              ),
              itemMinPrice: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Minimum price of the item.' }),
              ),
              listBrand1BuyTogether: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'Brand first list for the promotion **Buy Together.',
                }),
              ),
              listCategory1BuyTogether: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'Category first list for the promotion **Buy Together**.',
                }),
              ),
              listSku1BuyTogether: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'SKU first list for the promotion **Buy Together**.',
                }),
              ),
              listSku2BuyTogether: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'SKU second list for the promotion **Buy Together**.',
                }),
              ),
              marketingTags: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Campaign audience marketing tags.' }),
                ).annotate({
                  description: "Array with all the campaign audience's marketing tags.",
                }),
              ),
              marketingTagsAreNotInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Defines if marketing tags are not inclusive.',
                }),
              ),
              maxInstallment: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Maximum value for installment.',
                }),
              ),
              maxUsage: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Defines how many times the campaign audience can be used.',
                }),
              ),
              maxUsagePerClient: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Defines if the campaign audience can be used multiple times per client.',
                }),
              ),
              merchants: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
              ),
              minInstallment: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Minimum value for installment.',
                }),
              ),
              minimumQuantityBuyTogether: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Minimum quantity for **Buy Together** promotion.',
                }),
              ),
              multipleUsePerClient: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Defines if the campaign audience can be used multiple times per client.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Target audience name.' }),
              ),
              origin: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                }),
              ),
              paymentsMethods: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Payment Method ID.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Payment Method Name.' }),
                    ),
                  }).annotate({ description: 'Object with information of the Payment Method.' }),
                ).annotate({ description: 'Array composed by all the Payments Methods.' }),
              ),
              paymentsRules: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
              ),
              percentualDiscountValueList: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.annotate({ description: 'Percentual discount value.' }),
                ).annotate({ description: 'Percentual discount value list.' }),
              ),
              products: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Product Name.' }),
                    ),
                  }).annotate({ description: 'Object with information of the product.' }),
                ).annotate({
                  description:
                    'Object composed by the products that will activate or deactivate the campaign audience.',
                }),
              ),
              productsAreInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                }),
              ),
              productsSpecifications: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
              ),
              quantityToAffectBuyTogether: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Quantity to affect **Buy Together** promotion.',
                }),
              ),
              restrictionsBins: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ description: "Card's BIN." })).annotate({
                  description: "The discount will be granted if the card's BIN is given.",
                }),
              ),
              shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Should distribute discount among matched items.',
                }),
              ),
              skus: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
                    name: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Name.' })),
                  }).annotate({ description: 'Object with information of the SKU.' }),
                ).annotate({
                  description:
                    'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                }),
              ),
              skusAreInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                }),
              ),
              slasIds: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ description: 'Shipping method.' })).annotate({
                  description:
                    'The discount will be granted if the shipping method is the same as the one given.',
                }),
              ),
              stores: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
              ),
              storesAreInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
              ),
              totalValueCeling: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Maximum chart value to active the campaign audience.',
                }),
              ),
              totalValueFloor: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Minimum chart value to active the campaign audience.',
                }),
              ),
              totalValueIncludeAllItems: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
              ),
              totalValueMode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Total chart value to active the campaign audience.',
                }),
              ),
              totalValuePurchase: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total value a client must have in past orders to active the campaign audience.',
                }),
              ),
              useNewProgressiveAlgorithm: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Use new progressive algorithm.' }),
              ),
              zipCodeRanges: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    inclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the zip code applies the campaign audience.',
                      }),
                    ),
                  }).annotate({ description: 'Zip code that applies the campaign audience.' }),
                ).annotate({
                  description: 'Range of the zip code that applies the campaign audience.',
                }),
              ),
            }).annotate({ description: 'Object with information about the target audience.' }),
          ).annotate({
            description:
              'Array that contains all target audience that the campaign audience will be valid.',
          }),
        ),
      }).annotate({ description: 'Object containing information about the campaign audience.' }),
    ).annotate({ description: 'Array of campaign audiences.' }),
  ),
})

export const postApiRnbPvtCampaignConfigurationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      beginDateUtc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Start date of the campaign audience in UTC format.',
          jsonSchemaExamples: ['2020-05-01T21:30:00Z'],
        }),
      ),
      endDateUtc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'End date of the campaign audience in UTC format.',
          jsonSchemaExamples: ['2020-05-02T01:30:00Z'],
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Campaign audience ID.',
          jsonSchemaExamples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'],
        }),
      ),
      isActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
          jsonSchemaExamples: [true],
        }),
      ),
      isAndOperator: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
          jsonSchemaExamples: [true],
        }),
      ),
      isArchived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
          jsonSchemaExamples: [false],
        }),
      ),
      lastModified: Schema.optionalKey(
        Schema.Struct({
          dateUtc: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date of the last update in UTC format.',
              jsonSchemaExamples: ['2020-05-01T21:22:01.807398Z'],
            }),
          ),
          user: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email of the user who made the last update.',
              jsonSchemaExamples: ['email@email.com'],
            }),
          ),
        }).annotate({
          description: 'Object with information about the last update of the campaign audience.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Campaign audience name.',
          jsonSchemaExamples: ['Interna'],
        }),
      ),
      targetConfigurations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            affiliates: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Affiliate ID.',
                      jsonSchemaExamples: ['1'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Affiliate Name.',
                      jsonSchemaExamples: ['Amazon'],
                    }),
                  ),
                }).annotate({ description: 'Object with information of the affiliate.' }),
              ).annotate({
                description:
                  'Marketplace order identifier. The discount will apply to selected affiliates.',
              }),
            ),
            areSalesChannelIdsExclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Shows if the trade policy IDs are exclusive.',
                jsonSchemaExamples: [false],
              }),
            ),
            brands: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Brand ID.', jsonSchemaExamples: ['1'] }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Brand Name.',
                      jsonSchemaExamples: ['Brand (1)'],
                    }),
                  ),
                }).annotate({ description: 'Object with information of the brand.' }),
              ).annotate({
                description:
                  'Object composed by the brands that will activate or deactivate the campaign audience.',
              }),
            ),
            brandsAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                jsonSchemaExamples: [true],
              }),
            ),
            campaigns: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Campaign Audiences that activate this promotion.',
                jsonSchemaExamples: [[]],
              }),
            ),
            cardIssuers: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            categories: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Category ID.',
                      jsonSchemaExamples: ['1'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Category Name.',
                      jsonSchemaExamples: ['Vinhos Tintos (1)'],
                    }),
                  ),
                }).annotate({ description: 'Object with information of the category.' }),
              ).annotate({
                description:
                  'Object composed by the categories that will activate or deactivate the campaign audience.',
              }),
            ),
            categoriesAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                jsonSchemaExamples: [true],
              }),
            ),
            clusterExpressions: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Cluster expression.',
                  jsonSchemaExamples: ['birthday=true'],
                }),
              ).annotate({ description: 'An expression to use with clusters.' }),
            ),
            clusterOperator: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaDeprecated: true }),
            ),
            collections: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Collection ID.',
                      jsonSchemaExamples: ['1'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Collection Name.',
                      jsonSchemaExamples: ['Collection (1)'],
                    }),
                  ),
                }).annotate({ description: 'Object with information of the collection.' }),
              ).annotate({
                description:
                  'Object composed by the collections that will activate or deactivate the campaign audience.',
              }),
            ),
            collections1BuyTogether: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Collection ID.',
                  jsonSchemaExamples: ['1'],
                }),
              ).annotate({
                description:
                  'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
              }),
            ),
            collections2BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            collectionsIsInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                jsonSchemaExamples: [true],
              }),
            ),
            compareListPriceAndPrice: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'If the **List Price** and **Price** are the same.',
                jsonSchemaExamples: [false],
              }),
            ),
            coupon: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            daysAgoOfPurchases: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of days that are considered to add the purchase history.',
                jsonSchemaExamples: [0],
              }),
            ),
            enableBuyTogetherPerSku: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Enable **Buy Together** per SKU.',
                jsonSchemaExamples: [false],
              }),
            ),
            featured: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Defines if the target audience is featured (`true`) or not (`false`).',
                jsonSchemaExamples: [false],
              }),
            ),
            firstBuyIsProfileOptimistic: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Applies the discount even if the user is not logged.',
                jsonSchemaExamples: [false],
              }),
            ),
            giftListTypes: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Gift List Type.',
                  jsonSchemaExamples: ['Wishlist'],
                }),
              ).annotate({ description: 'Gifts List Type.' }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target audience ID.',
                jsonSchemaExamples: ['77ae1e4c-a216-4b15-a4a3-ae64ec298988'],
              }),
            ),
            idSellerIsInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Shows if at least one of the sellers must be valid to active the campaign audience.',
                jsonSchemaExamples: [false],
              }),
            ),
            idsSalesChannel: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Trade policy ID.',
                  jsonSchemaExamples: ['Principal'],
                }),
              ).annotate({
                description: 'Shows the trade policies that active the campaign audience.',
              }),
            ),
            installment: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
            ),
            isDifferentListPriceAndPrice: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Applies the campaign audience only if the list price and price is different.',
                jsonSchemaExamples: [false],
              }),
            ),
            isFirstBuy: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: "Applies the discount only if it's a first buy.",
                jsonSchemaExamples: [false],
              }),
            ),
            isMinMaxInstallments: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                jsonSchemaExamples: [false],
              }),
            ),
            isSlaSelected: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                jsonSchemaExamples: [false],
              }),
            ),
            itemMaxPrice: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Maximum price of the item.',
                jsonSchemaExamples: [0],
              }),
            ),
            itemMinPrice: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Minimum price of the item.',
                jsonSchemaExamples: [0],
              }),
            ),
            listBrand1BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Brand first list for the promotion **Buy Together.',
                jsonSchemaExamples: [[]],
              }),
            ),
            listCategory1BuyTogether: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Category ID.',
                      jsonSchemaExamples: ['1'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Category name.',
                      jsonSchemaExamples: ['Vinhos Tintos (1)'],
                    }),
                  ),
                }),
              ).annotate({
                description: 'Category first list for the promotion **Buy Together**.',
              }),
            ),
            listSku1BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'SKU first list for the promotion **Buy Together**.',
                jsonSchemaExamples: [[]],
              }),
            ),
            listSku2BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'SKU second list for the promotion **Buy Together**.',
                jsonSchemaExamples: [[]],
              }),
            ),
            marketingTags: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Campaign audience marketing tags.',
                  jsonSchemaExamples: ['MKT1'],
                }),
              ).annotate({ description: "Array with all campaign audience's marketing tags." }),
            ),
            marketingTagsAreNotInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Shows if marketing tags are not inclusive.',
                jsonSchemaExamples: [false],
              }),
            ),
            maxInstallment: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Maximum value for installment.',
                jsonSchemaExamples: [0],
              }),
            ),
            maxUsage: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Defines how many times the campaign audience can be used.',
                jsonSchemaExamples: [0],
              }),
            ),
            maxUsagePerClient: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
                jsonSchemaExamples: [0],
              }),
            ),
            merchants: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            minInstallment: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Minimum value for installment.',
                jsonSchemaExamples: [0],
              }),
            ),
            minimumQuantityBuyTogether: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Minimum quantity for **Buy Together** promotion.',
                jsonSchemaExamples: [1],
              }),
            ),
            multipleUsePerClient: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
                jsonSchemaExamples: [false],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target audience name.',
                jsonSchemaExamples: ['Social Sellers'],
              }),
            ),
            origin: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                jsonSchemaExamples: ['Marketplace'],
              }),
            ),
            paymentsMethods: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Payment Method ID.',
                      jsonSchemaExamples: ['2'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Payment Method Name.',
                      jsonSchemaExamples: ['Visa (2)'],
                    }),
                  ),
                }).annotate({ description: 'Object with information of the Payment Method.' }),
              ).annotate({ description: 'Array composed by all the Payments Methods.' }),
            ),
            paymentsRules: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            percentualDiscountValueList: Schema.optionalKey(
              Schema.Array(
                Schema.Number.annotate({
                  description: 'Percentual discount value.',
                  jsonSchemaExamples: [0],
                }),
              ).annotate({ description: 'Percentual discount value list.' }),
            ),
            products: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Product ID.',
                      jsonSchemaExamples: ['1'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Product Name.',
                      jsonSchemaExamples: ['Vinho (1)'],
                    }),
                  ),
                }).annotate({ description: 'Object with information of the product.' }),
              ).annotate({
                description:
                  'Object composed by the products that will activate or deactivate the campaign audience.',
              }),
            ),
            productsAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                jsonSchemaExamples: [true],
              }),
            ),
            productsSpecifications: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            quantityToAffectBuyTogether: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Quantity to affect **Buy Together** promotion.',
                jsonSchemaExamples: [0],
              }),
            ),
            restrictionsBins: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: "Card's BIN.",
                  jsonSchemaExamples: ['1234'],
                }),
              ).annotate({
                description: "The discount will be granted if the card's BIN is given.",
              }),
            ),
            shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Should distribute discount among matched items.',
                jsonSchemaExamples: [false],
              }),
            ),
            skus: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['1'] }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'SKU Name.',
                      jsonSchemaExamples: ['Vinho tinto (1)'],
                    }),
                  ),
                }).annotate({ description: 'Object with information of the SKU.' }),
              ).annotate({
                description:
                  'Object composed by the SKUs that will activate or deactivate the campaign audience.',
              }),
            ),
            skusAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                jsonSchemaExamples: [true],
              }),
            ),
            slasIds: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Shipping method.',
                  jsonSchemaExamples: ['Express'],
                }),
              ).annotate({
                description:
                  'The discount will be granted if the shipping method is the same as the one given.',
              }),
            ),
            stores: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            storesAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
            ),
            totalValueCeling: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Maximum chart value to active the campaign audience.',
                jsonSchemaExamples: [0],
              }),
            ),
            totalValueFloor: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Minimum chart value to active the campaign audience.',
                jsonSchemaExamples: [40],
              }),
            ),
            totalValueIncludeAllItems: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
            ),
            totalValueMode: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Total chart value to active the campaign audience.',
                jsonSchemaExamples: ['IncludeMatchedItems'],
              }),
            ),
            totalValuePurchase: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total value a client must have in past orders to active the campaign audience.',
                jsonSchemaExamples: [0],
              }),
            ),
            useNewProgressiveAlgorithm: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Use new progressive algorithm.',
                jsonSchemaExamples: [false],
              }),
            ),
            zipCodeRanges: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  inclusive: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Defines if the zip code applies the campaign audience.',
                      jsonSchemaExamples: [false],
                    }),
                  ),
                }).annotate({ description: 'Zip code that applies the campaign audience.' }),
              ).annotate({
                description: 'Range of the zip code that applies the campaign audience.',
              }),
            ),
          }).annotate({ description: 'Object with information about the target audience.' }),
        ).annotate({
          description:
            'Array that contains all target audience that the campaign audience will be valid.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      beginDateUtc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Start date of the campaign audience in UTC format.',
        }),
      ),
      endDateUtc: Schema.optionalKey(
        Schema.String.annotate({ description: 'End date of the campaign audience in UTC format.' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'Campaign audience ID.' })),
      isActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
        }),
      ),
      isAndOperator: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
        }),
      ),
      isArchived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
        }),
      ),
      lastModified: Schema.optionalKey(
        Schema.Struct({
          dateUtc: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date of the most recent update in UTC format.',
            }),
          ),
          user: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email of the user who updated the campaign audience for the latest time.',
            }),
          ),
        }).annotate({
          description:
            'Object with information about the most recent update of the campaign audience.',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Campaign audience name.' })),
      targetConfigurations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            affiliates: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Affiliate ID.' })),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Affiliate Name.' }),
                  ),
                }).annotate({ description: 'Object with information of the affiliate.' }),
              ).annotate({
                description:
                  'Marketplace order identifier. The discount will apply to selected affiliates.',
              }),
            ),
            areSalesChannelIdsExclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines if the trade policy IDs are exclusive.',
              }),
            ),
            brands: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Brand ID.' })),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'Brand Name.' })),
                }).annotate({ description: 'Object with information of the brand.' }),
              ).annotate({
                description:
                  'Object composed by the brands that will activate or deactivate the campaign audience.',
              }),
            ),
            brandsAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
              }),
            ),
            campaigns: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Campaign Audiences that activate this promotion.',
              }),
            ),
            cardIssuers: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            categories: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Category ID.' })),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Category Name.' }),
                  ),
                }).annotate({ description: 'Object with information of the category.' }),
              ).annotate({
                description:
                  'Object composed by the categories that will activate or deactivate the campaign audience.',
              }),
            ),
            categoriesAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
              }),
            ),
            clusterExpressions: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Cluster expression.' })).annotate(
                { description: 'An expression to use with clusters.' },
              ),
            ),
            clusterOperator: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaDeprecated: true }),
            ),
            collections: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Collection ID.' })),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Collection Name.' }),
                  ),
                }).annotate({ description: 'Object with information of the collection.' }),
              ).annotate({
                description:
                  'Object composed by the collections that will activate or deactivate the campaign audience.',
              }),
            ),
            collections1BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Collection ID.' })).annotate({
                description:
                  'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
              }),
            ),
            collections2BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            collectionsIsInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
              }),
            ),
            compareListPriceAndPrice: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'If the **List Price** and **Price** are the same.',
              }),
            ),
            coupon: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            daysAgoOfPurchases: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of days that are considered to add the purchase history.',
              }),
            ),
            enableBuyTogetherPerSku: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Enable **Buy Together** per SKU.' }),
            ),
            featured: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines if the target audience is feature (`true`) or not (`false`).',
              }),
            ),
            firstBuyIsProfileOptimistic: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Applies the discount even if the user is not logged.',
              }),
            ),
            giftListTypes: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Gift List Type.' })).annotate({
                description: 'Gifts List Type.',
              }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Target audience ID.' })),
            idSellerIsInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Defines if at least one of the sellers must be valid to active the campaign audience.',
              }),
            ),
            idsSalesChannel: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Trade policy ID.' })).annotate({
                description:
                  'Array with all the trade policies that activate the campaign audience.',
              }),
            ),
            installment: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
            ),
            isDifferentListPriceAndPrice: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Applies the campaign audience only if the list price and price is different.',
              }),
            ),
            isFirstBuy: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: "Applies the discount only if it's a first buy.",
              }),
            ),
            isMinMaxInstallments: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
              }),
            ),
            isSlaSelected: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Applies selected discount only when one of the defined shipping method is selected by the customer.',
              }),
            ),
            itemMaxPrice: Schema.optionalKey(
              Schema.Number.annotate({ description: 'Maximum price of the item.' }),
            ),
            itemMinPrice: Schema.optionalKey(
              Schema.Number.annotate({ description: 'Minimum price of the item.' }),
            ),
            listBrand1BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Brand first list for the promotion **Buy Together.',
              }),
            ),
            listCategory1BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Category first list for the promotion **Buy Together**.',
              }),
            ),
            listSku1BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'SKU first list for the promotion **Buy Together**.',
              }),
            ),
            listSku2BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'SKU second list for the promotion **Buy Together**.',
              }),
            ),
            marketingTags: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ description: 'Campaign audience marketing tags.' }),
              ).annotate({ description: "Array with all the campaign audience's marketing tags." }),
            ),
            marketingTagsAreNotInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines if marketing tags are not inclusive.',
              }),
            ),
            maxInstallment: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Maximum value for installment.',
              }),
            ),
            maxUsage: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Defines how many times the campaign audience can be used.',
              }),
            ),
            maxUsagePerClient: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
              }),
            ),
            merchants: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            minInstallment: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Minimum value for installment.',
              }),
            ),
            minimumQuantityBuyTogether: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Minimum quantity for **Buy Together** promotion.',
              }),
            ),
            multipleUsePerClient: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Target audience name.' }),
            ),
            origin: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
              }),
            ),
            paymentsMethods: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Payment Method ID.' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Payment Method Name.' }),
                  ),
                }).annotate({ description: 'Object with information of the Payment Method.' }),
              ).annotate({ description: 'Array composed by all the Payments Methods.' }),
            ),
            paymentsRules: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            percentualDiscountValueList: Schema.optionalKey(
              Schema.Array(
                Schema.Number.annotate({ description: 'Percentual discount value.' }),
              ).annotate({ description: 'Percentual discount value list.' }),
            ),
            products: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Product Name.' }),
                  ),
                }).annotate({ description: 'Object with information of the product.' }),
              ).annotate({
                description:
                  'Object composed by the products that will activate or deactivate the campaign audience.',
              }),
            ),
            productsAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
              }),
            ),
            productsSpecifications: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            quantityToAffectBuyTogether: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Quantity to affect **Buy Together** promotion.',
              }),
            ),
            restrictionsBins: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: "Card's BIN." })).annotate({
                description: "The discount will be granted if the card's BIN is given.",
              }),
            ),
            shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Should distribute discount among matched items.',
              }),
            ),
            skus: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Name.' })),
                }).annotate({ description: 'Object with information of the SKU.' }),
              ).annotate({
                description:
                  'Object composed by the SKUs that will activate or deactivate the campaign audience.',
              }),
            ),
            skusAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
              }),
            ),
            slasIds: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Shipping method.' })).annotate({
                description:
                  'The discount will be granted if the shipping method is the same as the one given.',
              }),
            ),
            stores: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            storesAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
            ),
            totalValueCeling: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Maximum chart value to active the campaign audience.',
              }),
            ),
            totalValueFloor: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Minimum chart value to active the campaign audience.',
              }),
            ),
            totalValueIncludeAllItems: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
            ),
            totalValueMode: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Total chart value to active the campaign audience.',
              }),
            ),
            totalValuePurchase: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total value a client must have in past orders to active the campaign audience.',
              }),
            ),
            useNewProgressiveAlgorithm: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Use new progressive algorithm.' }),
            ),
            zipCodeRanges: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  inclusive: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Defines if the zip code applies the campaign audience.',
                    }),
                  ),
                }).annotate({ description: 'Zip code that applies the campaign audience.' }),
              ).annotate({
                description: 'Range of the zip code that applies the campaign audience.',
              }),
            ),
          }).annotate({ description: 'Object with information about the target audience.' }),
        ).annotate({
          description:
            'Array that contains all target audience that the campaign audience will be valid.',
        }),
      ),
    }),
  ),
})

export const getApiRnbPvtCampaignConfigurationCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaignId: Schema.String.annotate({
        jsonSchemaExamples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      beginDateUtc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Start date of the campaign audience in UTC format.',
        }),
      ),
      endDateUtc: Schema.optionalKey(
        Schema.String.annotate({ description: 'End date of the campaign audience in UTC format.' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'Campaign audience ID.' })),
      isActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
        }),
      ),
      isAndOperator: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
        }),
      ),
      isArchived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
        }),
      ),
      lastModified: Schema.optionalKey(
        Schema.Struct({
          dateUtc: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date of the most recent update in UTC format.',
            }),
          ),
          user: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email of the user who updated the campaign audience for the latest time.',
            }),
          ),
        }).annotate({
          description:
            'Object with information about the most recent update of the campaign audience.',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Campaign audience name.' })),
      targetConfigurations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            affiliates: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Affiliate ID.' })),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Affiliate Name.' }),
                  ),
                }).annotate({ description: 'Object with information of the affiliate.' }),
              ).annotate({
                description:
                  'Marketplace order identifier. The discount will apply to selected affiliates.',
              }),
            ),
            areSalesChannelIdsExclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines if the trade policy IDs are exclusive.',
              }),
            ),
            brands: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Brand ID.' })),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'Brand Name.' })),
                }).annotate({ description: 'Object with information of the brand.' }),
              ).annotate({
                description:
                  'Object composed by the brands that will activate or deactivate the campaign audience.',
              }),
            ),
            brandsAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
              }),
            ),
            campaigns: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Campaign Audiences that activate this promotion.',
              }),
            ),
            cardIssuers: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            categories: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Category ID.' })),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Category Name.' }),
                  ),
                }).annotate({ description: 'Object with information of the category.' }),
              ).annotate({
                description:
                  'Object composed by the categories that will activate or deactivate the campaign audience.',
              }),
            ),
            categoriesAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
              }),
            ),
            clusterExpressions: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Cluster expression.' })).annotate(
                { description: 'An expression to use with clusters.' },
              ),
            ),
            collections: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Collection ID.' })),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Collection Name.' }),
                  ),
                }).annotate({ description: 'Object with information of the collection.' }),
              ).annotate({
                description:
                  'Object composed by the collections that will activate or deactivate the campaign audience.',
              }),
            ),
            collections1BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Collection ID.' })).annotate({
                description:
                  'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
              }),
            ),
            collections2BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            collectionsIsInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
              }),
            ),
            compareListPriceAndPrice: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'If the **List Price** and **Price** are the same.',
              }),
            ),
            coupon: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            daysAgoOfPurchases: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of days that are considered to add the purchase history.',
              }),
            ),
            enableBuyTogetherPerSku: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Enable **Buy Together** per SKU.' }),
            ),
            featured: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Defines if the target audience is featured (`true`) or not (`false`).',
              }),
            ),
            firstBuyIsProfileOptimistic: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Applies the discount even if the user is not logged.',
              }),
            ),
            giftListTypes: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Gift List Type.' })).annotate({
                description: 'Gifts List Type.',
              }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Target audience ID.' })),
            idSellerIsInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Defines if at least one of the sellers must be valid to active the campaign audience.',
              }),
            ),
            idsSalesChannel: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Trade policy ID.' })).annotate({
                description:
                  'Array with all the trade policies that activate the campaign audience.',
              }),
            ),
            installment: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
            ),
            isDifferentListPriceAndPrice: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Applies the campaign audience only if the list price and price is different.',
              }),
            ),
            isFirstBuy: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: "Applies the discount only if it's a first buy.",
              }),
            ),
            isMinMaxInstallments: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
              }),
            ),
            isSlaSelected: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Applies selected discount only when one of the defined shipping method is selected by the customer.',
              }),
            ),
            itemMaxPrice: Schema.optionalKey(
              Schema.Number.annotate({ description: 'Maximum price of the item.' }),
            ),
            itemMinPrice: Schema.optionalKey(
              Schema.Number.annotate({ description: 'Minimum price of the item.' }),
            ),
            listBrand1BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Brand first list for the promotion **Buy Together.',
              }),
            ),
            listCategory1BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Category first list for the promotion **Buy Together**.',
              }),
            ),
            listSku1BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'SKU first list for the promotion **Buy Together**.',
              }),
            ),
            listSku2BuyTogether: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'SKU second list for the promotion **Buy Together**.',
              }),
            ),
            marketingTags: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ description: 'Campaign audience marketing tags.' }),
              ).annotate({ description: "Array with all the campaign audience's marketing tags." }),
            ),
            marketingTagsAreNotInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines if marketing tags are not inclusive.',
              }),
            ),
            maxInstallment: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Maximum value for installment.',
              }),
            ),
            maxUsage: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Defines how many times the campaign audience can be used.',
              }),
            ),
            maxUsagePerClient: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
              }),
            ),
            merchants: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            minInstallment: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Minimum value for installment.',
              }),
            ),
            minimumQuantityBuyTogether: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Minimum quantity for **Buy Together** promotion.',
              }),
            ),
            multipleUsePerClient: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Defines if the campaign audience can be used multiple times per client.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Target audience name.' }),
            ),
            origin: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
              }),
            ),
            paymentsMethods: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Payment Method ID.' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Payment Method Name.' }),
                  ),
                }).annotate({ description: 'Object with information of the Payment Method.' }),
              ).annotate({ description: 'Array composed by all the Payments Methods.' }),
            ),
            paymentsRules: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            percentualDiscountValueList: Schema.optionalKey(
              Schema.Array(
                Schema.Number.annotate({ description: 'Percentual discount value.' }),
              ).annotate({ description: 'Percentual discount value list.' }),
            ),
            products: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Product Name.' }),
                  ),
                }).annotate({ description: 'Object with information of the product.' }),
              ).annotate({
                description:
                  'Object composed by the products that will activate or deactivate the campaign audience.',
              }),
            ),
            productsAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
              }),
            ),
            productsSpecifications: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            quantityToAffectBuyTogether: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Quantity to affect **Buy Together** promotion.',
              }),
            ),
            restrictionsBins: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: "Card's BIN." })).annotate({
                description: "The discount will be granted if the card's BIN is given.",
              }),
            ),
            shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Should distribute discount among matched items.',
              }),
            ),
            skus: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'SKU Name.' })),
                }).annotate({ description: 'Object with information of the SKU.' }),
              ).annotate({
                description:
                  'Object composed by the SKUs that will activate or deactivate the campaign audience.',
              }),
            ),
            skusAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
              }),
            ),
            slasIds: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Shipping method.' })).annotate({
                description:
                  'The discount will be granted if the shipping method is the same as the one given.',
              }),
            ),
            stores: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
            ),
            storesAreInclusive: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
            ),
            totalValueCeling: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Maximum chart value to active the campaign audience.',
              }),
            ),
            totalValueFloor: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Minimum chart value to active the campaign audience.',
              }),
            ),
            totalValueIncludeAllItems: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
            ),
            totalValueMode: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Total chart value to active the campaign audience.',
              }),
            ),
            totalValuePurchase: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Total value a client must have in past orders to active the campaign audience.',
              }),
            ),
            useNewProgressiveAlgorithm: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Use new progressive algorithm.' }),
            ),
            zipCodeRanges: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  inclusive: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Defines if the zip code applies the campaign audience.',
                    }),
                  ),
                }).annotate({ description: 'Zip code that applies the campaign audience.' }),
              ).annotate({
                description: 'Range of the zip code that applies the campaign audience.',
              }),
            ),
          }).annotate({ description: 'Object with information about the target audience.' }),
        ).annotate({
          description:
            'Array that contains all target audience that the campaign audience will be valid.',
        }),
      ),
    }),
  ),
})

export const getApiRnbPvtCouponHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        couponCode: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon code.' })),
        expirationIntervalPerUse: Schema.optionalKey(
          Schema.String.annotate({ description: 'Coupon expiration interval per use.' }),
        ),
        isArchived: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines if the coupon is archived (`true`) or not (`false`).',
          }),
        ),
        lastModifiedUtc: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Date and time of the last update of the coupon in UTC format.',
          }),
        ),
        maxItemsPerClient: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum items per client that the coupon can be applied.',
          }),
        ),
        utmCampaign: Schema.optionalKey(
          Schema.String.annotate({ description: 'UTM campaign code.' }),
        ),
        utmSource: Schema.optionalKey(Schema.String.annotate({ description: 'UTM source code.' })),
      }).annotate({ description: 'Object with information about the coupon.' }),
    ),
  ),
})

export const postApiRnbPvtCouponHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      couponCode: Schema.String.annotate({
        description: 'Coupon code.',
        jsonSchemaExamples: ['test'],
      }),
      expirationIntervalPerUse: Schema.String.annotate({
        description: 'Coupon expiration interval per use.',
        jsonSchemaExamples: ['00:00:00'],
      }),
      isArchived: Schema.Boolean.annotate({
        description: 'Defines if the coupon is archived (`true`) or not (`false`).',
        jsonSchemaExamples: [false],
      }),
      maxItemsPerClient: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum items per client that the coupon can be applied.',
        jsonSchemaExamples: [10],
      }),
      utmCampaign: Schema.String.annotate({
        description: 'UTM campaign code.',
        jsonSchemaExamples: ['coupon3'],
      }),
      utmSource: Schema.String.annotate({
        description: 'UTM source code.',
        jsonSchemaExamples: ['coupon3'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      couponCode: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon code.' })),
      expirationIntervalPerUse: Schema.optionalKey(
        Schema.String.annotate({ description: 'Coupon expiration interval per use.' }),
      ),
      isArchived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the coupon is archived (`true`) or not (`false`).',
        }),
      ),
      lastModifiedUtc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date and time of the last update of the coupon in UTC format.',
        }),
      ),
      maxItemsPerClient: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum items per client that the coupon can be applied.',
        }),
      ),
      utmCampaign: Schema.optionalKey(
        Schema.String.annotate({ description: 'UTM campaign code.' }),
      ),
      utmSource: Schema.optionalKey(Schema.String.annotate({ description: 'UTM source code.' })),
    }),
  ),
})

export const postApiRnbPvtCouponIndexHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      couponCode: Schema.String.annotate({
        description: 'Coupon code.',
        jsonSchemaExamples: ['summersale10'],
      }),
      expirationIntervalPerUse: Schema.String.annotate({
        description: 'Coupon expiration interval per use.',
        jsonSchemaExamples: ['00:00:00'],
      }),
      maxItemsPerClient: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum items per client that the coupon can be applied.',
        jsonSchemaExamples: [10],
      }),
      utmCampaign: Schema.optionalKey(
        Schema.String.annotate({
          description: 'UTM campaign code.',
          jsonSchemaExamples: ['summer'],
        }),
      ),
      utmSource: Schema.String.annotate({
        description: 'UTM source code.',
        jsonSchemaExamples: ['email'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      couponCode: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon code.' })),
      expirationIntervalPerUse: Schema.optionalKey(
        Schema.String.annotate({ description: 'Coupon expiration interval per use.' }),
      ),
      isArchived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the coupon is archived (`true`) or not (`false`).',
        }),
      ),
      lastModifiedUtc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date and time of the last update of the coupon in UTC format.',
        }),
      ),
      maxItemsPerClient: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum items per client that the coupon can be applied.',
        }),
      ),
      utmCampaign: Schema.optionalKey(
        Schema.String.annotate({ description: 'UTM campaign code.' }),
      ),
      utmSource: Schema.optionalKey(Schema.String.annotate({ description: 'UTM source code.' })),
    }),
  ),
})

export const getApiRnbPvtCouponUsageCouponCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['test'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      couponCode: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon code.' })),
      hostName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the store.' })),
      profileUsages: Schema.optionalKey(
        Schema.Struct({
          profileId: Schema.optionalKey(
            Schema.Struct({
              orderUsage: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    orderId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Order ID.' }),
                    ),
                    usageDateUtc: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Date and time when the coupon was used in the order in UTC format.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Object with information about the order that the coupon was used.',
                  }),
                ).annotate({ description: 'Array with all the orders that the coupon was used.' }),
              ),
            }).annotate({ description: 'Profile ID.' }),
          ),
        }).annotate({ description: 'Object with information where and when the coupon was used.' }),
      ),
    }),
  ),
})

export const getApiRnbPvtCouponCouponCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['promo10'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      couponCode: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon code.' })),
      expirationIntervalPerUse: Schema.optionalKey(
        Schema.String.annotate({ description: 'Coupon expiration interval per use.' }),
      ),
      isArchived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines if the coupon is archived (`true`) or not (`false`).',
        }),
      ),
      lastModifiedUtc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date and time of the last update of the coupon in UTC format.',
        }),
      ),
      maxItemsPerClient: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum items per client that the coupon can be applied.',
        }),
      ),
      utmCampaign: Schema.optionalKey(
        Schema.String.annotate({ description: 'UTM campaign code.' }),
      ),
      utmSource: Schema.optionalKey(Schema.String.annotate({ description: 'UTM source code.' })),
    }),
  ),
})

export const postApiRnbPvtCouponsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quantity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [10] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      couponCode: Schema.String.annotate({
        description: 'Coupon code.',
        jsonSchemaExamples: ['ctest'],
      }),
      expirationIntervalPerUse: Schema.String.annotate({
        description: 'Coupon expiration interval per use.',
        jsonSchemaExamples: ['00:00:00'],
      }),
      maxItemsPerClient: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Defines if the coupon is archived (`true`) or not (`false`).',
        jsonSchemaExamples: [1],
      }),
      utmCampaign: Schema.String.annotate({
        description: 'UTM campaign code.',
        jsonSchemaExamples: ['cupom3'],
      }),
      utmSource: Schema.String.annotate({
        description: 'UTM source code.',
        jsonSchemaExamples: ['cupom3'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ description: 'Coupon code.' })).annotate({
      description: 'Array with the generated coupon codes.',
    }),
  ),
})

export const postApiRnbPvtImportCalculatorConfigurationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['text/csv'] }),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'x-vtex-calculator-name': Schema.String.annotate({ jsonSchemaExamples: ['Test'] }),
      'x-vtex-cumulative': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [false] }),
      ),
      'x-vtex-cluster-operator': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['any'] }),
      ),
      'x-vtex-cluster-expression': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['cluster_name=true'] }),
      ),
      'x-vtex-start-date': Schema.String.annotate({
        jsonSchemaExamples: ['2020-08-18T16:00:00+3:00'],
      }),
      'x-vtex-end-date': Schema.String.annotate({
        jsonSchemaExamples: ['2020-08-18T16:30:00+3:00'],
      }),
      'x-vtex-accumulate-with-manual-prices': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [false] }),
    }),
  ),
})

export const putApiRnbPvtImportCalculatorConfigurationPromotionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      promotionId: Schema.String.annotate({
        jsonSchemaExamples: ['dc6b6f59-ec2b-4a13-8490-0d1e0c53ddf9'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['text/csv'] }),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'x-vtex-calculator-name': Schema.String.annotate({ jsonSchemaExamples: ['Test'] }),
      'x-vtex-cumulative': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [false] }),
      ),
      'x-vtex-cluster-operator': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['any'] }),
      ),
      'x-vtex-cluster-expression': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['cluster_name=true'] }),
      ),
      'x-vtex-start-date': Schema.String.annotate({
        jsonSchemaExamples: ['2020-08-18T16:00:00+3:00'],
      }),
      'x-vtex-end-date': Schema.String.annotate({
        jsonSchemaExamples: ['2020-08-18T16:30:00+3:00'],
      }),
      'x-vtex-accumulate-with-manual-prices': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [false] }),
    }),
  ),
})

export const postApiRnbPvtMultipleCouponsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        couponConfiguration: Schema.Struct({
          couponCode: Schema.String.annotate({
            description: 'Coupon code.',
            jsonSchemaExamples: ['test'],
          }),
          expirationIntervalPerUse: Schema.String.annotate({
            description: 'Coupon expiration interval per use.',
            jsonSchemaExamples: ['00:00:00'],
          }),
          isArchived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines if the coupon is archived (`true`) or not (`false`).',
              jsonSchemaExamples: [false],
            }),
          ),
          maxItemsPerClient: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum items per client that the coupon can be applied.',
            jsonSchemaExamples: [10],
          }),
          utmCampaign: Schema.String.annotate({
            description: 'utmCampaign code.',
            jsonSchemaExamples: [''],
          }),
          utmSource: Schema.String.annotate({
            description: 'utmSource code.',
            jsonSchemaExamples: ['coupon3'],
          }),
        }).annotate({
          description: 'Object that contains all coupon configuration.',
          jsonSchemaExamples: [
            {
              couponCode: 'test',
              expirationIntervalPerUse: '00:00:00',
              maxItemsPerClient: 10,
              utmCampaign: '',
              utmSource: 'coupon3',
            },
          ],
        }),
        quantity: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Quantity of coupons created. The value must be a minimum of `1` and at maximum `1000`. If the amount is `1`, the coupon code will be the value of the `couponCode` parameter. If the value is greater than `1`, the coupon code will receive a random suffix.',
          jsonSchemaExamples: [1],
        }),
      }),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.String.annotate({ description: 'Coupon code.', jsonSchemaExamples: ['promobf'] }),
    ).annotate({ description: 'Array with the coupon codes that were created.' }),
  ),
})

export const getApiRnbPvtTaxesCalculatorconfigurationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      archivedItems: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Archived item.' })).annotate({
          description: 'Archived items.',
        }),
      ),
      disabledItems: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Disabled item.' })).annotate({
          description: 'Disabled items.',
        }),
      ),
      items: Schema.optionalKey(GetTaxesSchema),
      limitConfiguration: Schema.optionalKey(
        Schema.Struct({
          activesCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Actives count.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Limit.' }),
          ),
        }).annotate({ description: 'Limit configuration.' }),
      ),
    }),
  ),
})

export const postApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        idCalculatorConfiguration: Schema.String.annotate({
          jsonSchemaExamples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
        }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  })

export const postApiRnbPvtUnarchiveCouponCouponCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['test'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Coupon code.' })),
})

export const postPriceSheetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(SavepriceRequestSchema).annotate({ description: '' }),
  ),
})

export const getPriceSheetAllPagePageSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ page: Schema.String, pageSize: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postPriceSheetContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PricebycontextRequestSchema),
})

export const getPriceSheetSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ skuId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const deletePriceSheetSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ skuId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getPriceSheetSkuIdTradePolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ skuId: Schema.String, tradePolicy: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['{{accountName}}'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postPubBundlesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CalculatediscountsandtaxesBundlesRequestSchema),
})
