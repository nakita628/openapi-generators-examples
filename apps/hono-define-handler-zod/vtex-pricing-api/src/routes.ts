import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DateRangeSchema = z
  .object({
    from: z
      .string()
      .meta({
        description: 'Indicates the date and time when the fixed price will start to be valid.',
      }),
    to: z
      .string()
      .meta({
        description:
          'Indicates the date and time from which the fixed price will no longer be valid.',
      }),
  })
  .meta({
    description: 'Trade Policy Fixed Price Validity Period Object.',
    examples: [{ from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' }],
  })

export type DateRange = z.infer<typeof DateRangeSchema>

export const FixedPriceSchema = z
  .object({
    dateRange: DateRangeSchema.exactOptional(),
    listPrice: z.number().nullable().meta({ description: 'Trade Policy List Price Value.' }),
    minQuantity: z.int32().meta({ description: 'Trade Policy Fixed Price Minimum Item Quantity.' }),
    tradePolicyId: z.string().meta({ description: 'Trade Policy ID.' }),
    value: z.number().meta({ description: 'Trade Policy Fixed Price Value.' }),
  })
  .meta({
    examples: [
      {
        dateRange: { from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' },
        listPrice: null,
        minQuantity: 1,
        tradePolicyId: '9',
        value: 300,
      },
    ],
  })

export type FixedPrice = z.infer<typeof FixedPriceSchema>

export const GetcomputedpriceSchema = z
  .object({
    costPrice: z.number().meta({ description: 'Cost price.' }).exactOptional(),
    listPrice: z
      .int32()
      .meta({ description: 'Trade Policy List Price, also known as "from" price.' }),
    priceValidUntil: z
      .string()
      .meta({
        description:
          'Date until when the computed price will be valid, due to price scheduling. If no price scheduling applies, this will be set a year from the current time.',
      }),
    sellingPrice: z
      .number()
      .meta({
        description:
          'Computed Price before applying coupons, promotions and taxes. This price may change before reaching the shelf.',
      }),
    tradePolicyId: z.string().meta({ description: 'Trade Policy ID.' }),
  })
  .meta({
    examples: [
      {
        costPrice: 76.92,
        listPrice: 30,
        priceValidUntil: '2018-12-20T18:12:14Z',
        sellingPrice: 18.9,
        tradePolicyId: '1',
      },
    ],
  })

export type Getcomputedprice = z.infer<typeof GetcomputedpriceSchema>

export const GetpriceSchema = z
  .object({
    basePrice: z.int32().meta({ description: "SKU's reference price." }),
    costPrice: z.int32().meta({ description: "SKU's cost price." }),
    fixedPrices: z
      .array(FixedPriceSchema)
      .meta({
        description:
          'The fixed price is a price that overlaps all other existing price configurations of a price table.',
      }),
    itemId: z.string().meta({ description: 'SKU ID.' }),
    listPrice: z.int32().meta({ description: 'Suggested retail price for the SKU.' }),
    markup: z.int32().meta({ description: "Desired profit margin with the SKU's sale." }),
  })
  .meta({
    examples: [
      {
        basePrice: 250,
        costPrice: 10,
        fixedPrices: [
          { listPrice: null, minQuantity: 1, tradePolicyId: '1', value: 666.66 },
          { listPrice: null, minQuantity: 1, tradePolicyId: '9', value: 4500 },
          {
            dateRange: { from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' },
            listPrice: null,
            minQuantity: 1,
            tradePolicyId: '9',
            value: 600,
          },
          {
            dateRange: { from: '2017-12-20T14:30:00Z', to: '2017-12-22T14:30:00Z' },
            listPrice: null,
            minQuantity: 1,
            tradePolicyId: '9',
            value: 5555.55,
          },
          {
            dateRange: { from: '2017-12-06T15:00:00Z', to: '2017-12-14T15:00:00Z' },
            listPrice: null,
            minQuantity: 1,
            tradePolicyId: '9',
            value: 555.55,
          },
          { listPrice: null, minQuantity: 1, tradePolicyId: '10', value: 5555.55 },
          { listPrice: null, minQuantity: 1, tradePolicyId: '18', value: 555.55 },
        ],
        itemId: '1234512354',
        listPrice: 300,
        markup: 2400,
      },
    ],
  })

export type Getprice = z.infer<typeof GetpriceSchema>

export const PricingConfigurationSchema = z
  .object({
    blockAccount: z
      .boolean()
      .meta({
        description: 'Defines if access to the Pricing APIs is blocked for external requests.',
        examples: [false],
      })
      .exactOptional(),
    blockedRoutes: z
      .array(z.string().meta({ description: 'Blocked route.' }))
      .nullable()
      .meta({ description: 'Array with all blocked routes.' })
      .exactOptional(),
    defaultMarkup: z.int32().meta({ description: 'Account default markup.', examples: [2] }),
    hasMigrated: z
      .boolean()
      .meta({
        description: 'Defines if the account has migrated to Pricing V2.',
        examples: [true],
      }),
    hasOptionalBasePrice: z
      .boolean()
      .meta({ description: 'Defines if optional base price is allowed.', examples: [false] })
      .exactOptional(),
    hasPriceInheritance: z
      .boolean()
      .meta({
        description: 'Deprecated. Use the `priceInheritance` field instead.',
        deprecated: true,
      })
      .exactOptional(),
    migrationStatus: z
      .string()
      .meta({ description: 'Pricing V2 migration status.', examples: ['Completed'] })
      .exactOptional(),
    minimumMarkups: z
      .record(z.string(), z.int32())
      .meta({ description: 'Account minimum markup.' }),
    priceInheritance: z
      .string()
      .meta({
        description:
          'Condition of price inheritance from its parent account. This field can have three possible values: `never` if the store should never inherit prices, `nonexistent` if the store should only inherit prices in case of nonexistent prices for a given product, or `always` if the store should always inherit prices, regardless of its own prices.',
        examples: ['nonexistent'],
      })
      .exactOptional(),
    priceTableLimit: z
      .int()
      .nullable()
      .meta({ description: 'Price Table Limit.', examples: [100] })
      .exactOptional(),
    priceTableSelectionStrategy: z
      .string()
      .default('first')
      .meta({
        description:
          'The strategy used to get prices when there is more than one option. Possible values: `first`, `highest`, `lowest`. Default: `first`.',
        examples: ['highest'],
      })
      .exactOptional(),
    priceVariation: z
      .object({
        lowerLimit: z
          .int()
          .nullable()
          .meta({ description: 'Lower variation limit.', examples: [1] })
          .exactOptional(),
        upperLimit: z
          .int()
          .nullable()
          .meta({ description: 'Upper variation limit.', examples: [10] })
          .exactOptional(),
      })
      .meta({ description: 'Price Variation object.' })
      .exactOptional(),
    sellersToOverride: z
      .array(z.any())
      .meta({ description: 'Overrides prices from sellers.' })
      .exactOptional(),
    tradePolicyConfigs: z
      .array(
        z.object({
          minimumMarkup: z
            .int()
            .meta({ description: 'Trade Policy Minimum Markup.', examples: [80] })
            .exactOptional(),
          rulesShouldAffectListPrice: z
            .boolean()
            .meta({
              description: 'Defines if the Price Rule should affect the list price too.',
              examples: [false],
            })
            .exactOptional(),
          tradePolicyId: z
            .string()
            .meta({ description: 'Trade Policy ID.', examples: ['b2c'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Trade Policy Configurations array.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        blockAccount: false,
        blockedRoutes: null,
        defaultMarkup: 100,
        hasMigrated: true,
        hasOptionalBasePrice: false,
        hasPriceInheritance: false,
        migrationStatus: 'Completed',
        minimumMarkups: { '1': 100, '2': 90 },
        priceInheritance: 'never',
        priceTableLimit: null,
        priceTableSelectionStrategy: 'first',
        priceVariation: { lowerLimit: null, upperLimit: null },
        sellersToOverride: [],
        tradePolicyConfigs: [],
      },
    ],
  })

export type PricingConfiguration = z.infer<typeof PricingConfigurationSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getPricingConfigHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const getPricingMigrationHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const getPricingPipelineCatalogHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(
    z.object({
      percentualModifier: z.int().meta({ description: 'Percentual modifier.' }).exactOptional(),
      rules: z
        .array(
          z
            .object({
              context: z
                .object({
                  brands: z
                    .record(z.string(), z.string().meta({ description: 'Brand ID.' }))
                    .meta({
                      description:
                        'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                    })
                    .exactOptional(),
                  categories: z
                    .record(z.string(), z.string().meta({ description: 'Category ID.' }))
                    .meta({
                      description:
                        'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                    })
                    .exactOptional(),
                  dateRange: z
                    .object({
                      from: z
                        .string()
                        .meta({
                          description: 'Date when rule will be activated. Date format: `RFC3339`.',
                        })
                        .exactOptional(),
                      to: z
                        .string()
                        .meta({
                          description:
                            'Date when the rule will be deactivated. Date format: `RFC3339`.',
                        })
                        .exactOptional(),
                    })
                    .nullable()
                    .meta({ description: 'The rule will be active during this time range.' })
                    .exactOptional(),
                  internalCategories: z
                    .object({})
                    .nullable()
                    .meta({ description: 'Internal Categories.' })
                    .exactOptional(),
                  markupRange: z
                    .object({
                      from: z
                        .int()
                        .meta({
                          description: 'Item markup should be greater than or equal to this value.',
                        })
                        .exactOptional(),
                      to: z
                        .int()
                        .meta({
                          description: 'Item markup should be less than or equal to this value.',
                        })
                        .exactOptional(),
                    })
                    .nullable()
                    .meta({
                      description:
                        "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                    })
                    .exactOptional(),
                  stockStatuses: z
                    .object({})
                    .nullable()
                    .meta({ description: 'Stock statuses.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                })
                .exactOptional(),
              id: z.number().meta({ description: 'Rule ID.' }).exactOptional(),
            })
            .meta({ description: 'Object containing a price table rule.' }),
        )
        .meta({ description: 'Array of rules for the price table.' })
        .exactOptional(),
      tradePolicyId: z
        .string()
        .meta({ description: 'Trade Policy ID (Price Table ID).' })
        .exactOptional(),
    }),
  ),
})

export const getPricingPipelineCatalogPriceTableIdHandler = defineHandler({
  param: z.object({ priceTableId: z.string().meta({ examples: ['b2c'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.object({
    percentualModifier: z.int().meta({ description: 'Percentual modifier.' }).exactOptional(),
    rules: z
      .array(
        z
          .object({
            context: z
              .object({
                brands: z
                  .record(z.string(), z.string().meta({ description: 'Brand ID.' }))
                  .meta({
                    description:
                      'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                  })
                  .exactOptional(),
                categories: z
                  .record(z.string(), z.string().meta({ description: 'Category ID.' }))
                  .meta({
                    description:
                      'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                  })
                  .exactOptional(),
                dateRange: z
                  .object({
                    from: z
                      .string()
                      .meta({
                        description: 'Date when rule will be activated. Date format: `RFC3339`.',
                      })
                      .exactOptional(),
                    to: z
                      .string()
                      .meta({
                        description:
                          'Date when the rule will be deactivated. Date format: `RFC3339`.',
                      })
                      .exactOptional(),
                  })
                  .nullable()
                  .meta({ description: 'The rule will be active during this time range.' })
                  .exactOptional(),
                internalCategories: z
                  .object({})
                  .nullable()
                  .meta({ description: 'Internal Categories.' })
                  .exactOptional(),
                markupRange: z
                  .object({
                    from: z
                      .int()
                      .meta({
                        description: 'Item markup should be greater than or equal to this value.',
                      })
                      .exactOptional(),
                    to: z
                      .int()
                      .meta({
                        description: 'Item markup should be less than or equal to this value.',
                      })
                      .exactOptional(),
                  })
                  .nullable()
                  .meta({
                    description:
                      "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                  })
                  .exactOptional(),
                stockStatuses: z
                  .object({})
                  .nullable()
                  .meta({ description: 'Stock statuses.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
              })
              .exactOptional(),
            id: z.number().meta({ description: 'Rule ID.' }).exactOptional(),
          })
          .meta({ description: 'Object containing a price table rule.' }),
      )
      .meta({ description: 'Array of rules for the price table.' })
      .exactOptional(),
    tradePolicyId: z
      .string()
      .meta({ description: 'Trade Policy ID (Price Table ID).' })
      .exactOptional(),
  }),
})

export const putPricingPipelineCatalogPriceTableIdHandler = defineHandler({
  param: z.object({ priceTableId: z.string() }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: z
    .object({
      rules: z
        .array(
          z
            .object({
              context: z
                .object({
                  brands: z
                    .record(
                      z.string(),
                      z.string().meta({ description: 'Brand ID.', examples: ['421'] }),
                    )
                    .meta({
                      description:
                        'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                    }),
                  categories: z
                    .record(
                      z.string(),
                      z.string().meta({ description: 'Category ID.', examples: ['209'] }),
                    )
                    .meta({
                      description:
                        'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                    }),
                  dateRange: z
                    .object({
                      from: z
                        .string()
                        .meta({
                          description: 'Date when rule will be activated. Date format: `RFC3339`.',
                          examples: ['2019-10-23T19:00:00.000Z'],
                        }),
                      to: z
                        .string()
                        .meta({
                          description:
                            'Date when the rule will be deactivated. Date format: `RFC3339`.',
                          examples: ['2019-10-26T00:00:00.000Z'],
                        }),
                    })
                    .meta({ description: 'The rule will be active during this time range.' }),
                  internalCategories: z
                    .object({})
                    .nullable()
                    .meta({ description: 'Internal Categories.', examples: [null] })
                    .exactOptional(),
                  markupRange: z
                    .object({
                      from: z
                        .int()
                        .meta({
                          description: 'Item markup should be greater than or equal to this value.',
                          examples: [0],
                        }),
                      to: z
                        .int()
                        .meta({
                          description: 'Item markup should be less than or equal to this value.',
                          examples: [200],
                        }),
                    })
                    .nullable()
                    .meta({
                      description:
                        "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                      examples: [null],
                    }),
                  stockStatuses: z
                    .object({})
                    .nullable()
                    .meta({ description: 'Stock statuses.', examples: [null] })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                }),
              id: z.int().meta({ description: 'Rule ID.', examples: [0] }),
              percentualModifier: z
                .number()
                .meta({ description: 'Percentual modifier.', examples: [0] }),
            })
            .meta({ description: 'Object containing a price table rule.' }),
        )
        .meta({ description: 'Array of rules for the price table.' }),
    })
    .meta({
      examples: [
        {
          rules: [
            {
              context: {
                brands: { 'Brand ID': '2000002', 'Brand Name': 'Whiskas' },
                categories: { 'Category ID': '1', 'Category Name': 'Alimentação' },
                dateRange: { from: '2022-01-23T19:00:00.000Z', to: '2023-10-26T00:00:00.000Z' },
                markupRange: { from: 0, to: 200 },
              },
              id: 1,
              percentualModifier: 0,
            },
          ],
        },
      ],
    }),
})

export const getPricingPricesItemIdHandler = defineHandler({
  param: z.object({
    itemId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: GetpriceSchema,
})

export const putPricingPricesItemIdHandler = defineHandler({
  param: z.object({
    itemId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().default('application/json'),
  }),
  json: z.object({
    basePrice: z
      .number()
      .default(100)
      .meta({
        description:
          'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
      }),
    costPrice: z
      .number()
      .default(35)
      .meta({
        description:
          'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
      })
      .exactOptional(),
    fixedPrices: z
      .array(
        z
          .object({
            dateRange: z
              .object({
                from: z
                  .string()
                  .meta({
                    description: 'Start date of the price.',
                    examples: ['2021-12-30T22:00:00-03:00'],
                  }),
                to: z
                  .string()
                  .meta({
                    description: 'End date of the price.',
                    examples: ['2021-12-30T22:00:00-03:00'],
                  }),
              })
              .meta({
                description: 'Period of time when the fixed price will be applied to the SKU.',
              })
              .exactOptional(),
            listPrice: z
              .number()
              .meta({ description: 'SKU List Fixed Price.', examples: [50.5] })
              .exactOptional(),
            minQuantity: z
              .int()
              .meta({
                description: 'Minimum quantity of the SKU for the fixed price to be applied.',
                examples: [2],
              }),
            tradePolicyId: z
              .string()
              .meta({
                description: 'Trade policy name or ID that will have the fixed price configured.',
                examples: ['1'],
              }),
            value: z.number().meta({ description: 'Fixed price value.', examples: [50.5] }),
          })
          .meta({ description: "Array with general information about the SKU's fixed prices." }),
      )
      .exactOptional(),
    listPrice: z.number().default(50).meta({ description: "SKU's suggested selling price." }),
    markup: z
      .int()
      .default(30)
      .meta({
        description:
          'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
      }),
  }),
})

export const deletePricingPricesItemIdHandler = defineHandler({
  param: z.object({
    itemId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getPricingPricesItemIdComputedPriceTableIdHandler = defineHandler({
  param: z.object({
    itemId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    priceTableId: z.string().meta({ examples: ['gold'] }),
  }),
  query: z.object({
    categoryIds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    brandId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [3] }),
    quantity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [2] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const getPricingPricesItemIdFixedHandler = defineHandler({
  param: z.object({
    itemId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().default('application/json'),
  }),
})

export const getPricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: z.object({
    itemId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    priceTableId: z.string().meta({ examples: ['gold'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const postPricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: z.object({
    itemId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    priceTableId: z.string().meta({ examples: ['priceTableA'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.array(
    z.object({
      dateRange: z
        .object({
          from: z
            .string()
            .meta({
              description: 'Start date of the price.',
              examples: ['2021-12-30T22:00:00-03:00'],
            }),
          to: z
            .string()
            .meta({
              description: 'End date of the price.',
              examples: ['2021-12-30T22:00:00-04:00'],
            }),
        })
        .meta({ description: 'Period of time when the fixed price will be applied to the SKU.' })
        .exactOptional(),
      listPrice: z
        .number()
        .meta({ description: 'SKU List Fixed Price.', examples: [50.5] })
        .exactOptional(),
      minQuantity: z
        .int()
        .meta({
          description: 'The minimum SKU quantity for the fixed price to be applied.',
          examples: [2],
        }),
      value: z.number().meta({ description: 'Fixed price value.', examples: [50.5] }),
    }),
  ),
})

export const deletePricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: z.object({
    itemId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
    priceTableId: z.string().meta({ examples: ['gold'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const getPricingTablesHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z
    .array(z.string().meta({ description: 'Price table name.' }))
    .meta({ description: 'Array of price tables.' }),
})
