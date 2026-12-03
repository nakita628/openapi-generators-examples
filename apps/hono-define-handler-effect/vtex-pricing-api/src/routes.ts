import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DateRangeSchema = Schema.Struct({
  from: Schema.String.annotate({
    description: 'Indicates the date and time when the fixed price will start to be valid.',
  }),
  to: Schema.String.annotate({
    description: 'Indicates the date and time from which the fixed price will no longer be valid.',
  }),
}).annotate({
  description: 'Trade Policy Fixed Price Validity Period Object.',
  jsonSchemaExamples: [{ from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' }],
})

export type DateRange = Schema.Schema.Type<typeof DateRangeSchema>

export const FixedPriceSchema = Schema.Struct({
  dateRange: Schema.optionalKey(DateRangeSchema),
  listPrice: Schema.NullOr(Schema.Number).annotate({
    description: 'Trade Policy List Price Value.',
  }),
  minQuantity: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Trade Policy Fixed Price Minimum Item Quantity.',
  }),
  tradePolicyId: Schema.String.annotate({ description: 'Trade Policy ID.' }),
  value: Schema.Number.annotate({ description: 'Trade Policy Fixed Price Value.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      dateRange: { from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' },
      listPrice: null,
      minQuantity: 1,
      tradePolicyId: '9',
      value: 300,
    },
  ],
})

export type FixedPrice = Schema.Schema.Type<typeof FixedPriceSchema>

export const GetcomputedpriceSchema = Schema.Struct({
  costPrice: Schema.optionalKey(Schema.Number.annotate({ description: 'Cost price.' })),
  listPrice: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Trade Policy List Price, also known as "from" price.',
  }),
  priceValidUntil: Schema.String.annotate({
    description:
      'Date until when the computed price will be valid, due to price scheduling. If no price scheduling applies, this will be set a year from the current time.',
  }),
  sellingPrice: Schema.Number.annotate({
    description:
      'Computed Price before applying coupons, promotions and taxes. This price may change before reaching the shelf.',
  }),
  tradePolicyId: Schema.String.annotate({ description: 'Trade Policy ID.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      costPrice: 76.92,
      listPrice: 30,
      priceValidUntil: '2018-12-20T18:12:14Z',
      sellingPrice: 18.9,
      tradePolicyId: '1',
    },
  ],
})

export type Getcomputedprice = Schema.Schema.Type<typeof GetcomputedpriceSchema>

export const GetpriceSchema = Schema.Struct({
  basePrice: Schema.Number.check(Schema.isInt32()).annotate({
    description: "SKU's reference price.",
  }),
  costPrice: Schema.Number.check(Schema.isInt32()).annotate({ description: "SKU's cost price." }),
  fixedPrices: Schema.Array(FixedPriceSchema).annotate({
    description:
      'The fixed price is a price that overlaps all other existing price configurations of a price table.',
  }),
  itemId: Schema.String.annotate({ description: 'SKU ID.' }),
  listPrice: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Suggested retail price for the SKU.',
  }),
  markup: Schema.Number.check(Schema.isInt32()).annotate({
    description: "Desired profit margin with the SKU's sale.",
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type Getprice = Schema.Schema.Type<typeof GetpriceSchema>

export const PricingConfigurationSchema = Schema.Struct({
  blockAccount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if access to the Pricing APIs is blocked for external requests.',
      jsonSchemaExamples: [false],
    }),
  ),
  blockedRoutes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String.annotate({ description: 'Blocked route.' }))).annotate(
      { description: 'Array with all blocked routes.' },
    ),
  ),
  defaultMarkup: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Account default markup.',
    jsonSchemaExamples: [2],
  }),
  hasMigrated: Schema.Boolean.annotate({
    description: 'Defines if the account has migrated to Pricing V2.',
    jsonSchemaExamples: [true],
  }),
  hasOptionalBasePrice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if optional base price is allowed.',
      jsonSchemaExamples: [false],
    }),
  ),
  hasPriceInheritance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Use the `priceInheritance` field instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  migrationStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pricing V2 migration status.',
      jsonSchemaExamples: ['Completed'],
    }),
  ),
  minimumMarkups: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
    description: 'Account minimum markup.',
  }),
  priceInheritance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Condition of price inheritance from its parent account. This field can have three possible values: `never` if the store should never inherit prices, `nonexistent` if the store should only inherit prices in case of nonexistent prices for a given product, or `always` if the store should always inherit prices, regardless of its own prices.',
      jsonSchemaExamples: ['nonexistent'],
    }),
  ),
  priceTableLimit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Price Table Limit.',
      jsonSchemaExamples: [100],
    }),
  ),
  priceTableSelectionStrategy: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('first')),
  ).annotate({
    description:
      'The strategy used to get prices when there is more than one option. Possible values: `first`, `highest`, `lowest`. Default: `first`.',
    jsonSchemaExamples: ['highest'],
  }),
  priceVariation: Schema.optionalKey(
    Schema.Struct({
      lowerLimit: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Lower variation limit.',
          jsonSchemaExamples: [1],
        }),
      ),
      upperLimit: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Upper variation limit.',
          jsonSchemaExamples: [10],
        }),
      ),
    }).annotate({ description: 'Price Variation object.' }),
  ),
  sellersToOverride: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Overrides prices from sellers.' }),
  ),
  tradePolicyConfigs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        minimumMarkup: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Trade Policy Minimum Markup.',
            jsonSchemaExamples: [80],
          }),
        ),
        rulesShouldAffectListPrice: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines if the Price Rule should affect the list price too.',
            jsonSchemaExamples: [false],
          }),
        ),
        tradePolicyId: Schema.optionalKey(
          Schema.String.annotate({ description: 'Trade Policy ID.', jsonSchemaExamples: ['b2c'] }),
        ),
      }),
    ).annotate({ description: 'Trade Policy Configurations array.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type PricingConfiguration = Schema.Schema.Type<typeof PricingConfigurationSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getPricingConfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getPricingMigrationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getPricingPipelineCatalogHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        percentualModifier: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Percentual modifier.' }),
        ),
        rules: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              context: Schema.optionalKey(
                Schema.Struct({
                  brands: Schema.optionalKey(
                    Schema.Record(
                      Schema.String,
                      Schema.String.annotate({ description: 'Brand ID.' }),
                    ).annotate({
                      description:
                        'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                    }),
                  ),
                  categories: Schema.optionalKey(
                    Schema.Record(
                      Schema.String,
                      Schema.String.annotate({ description: 'Category ID.' }),
                    ).annotate({
                      description:
                        'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                    }),
                  ),
                  dateRange: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Struct({
                        from: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Date when rule will be activated. Date format: `RFC3339`.',
                          }),
                        ),
                        to: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Date when the rule will be deactivated. Date format: `RFC3339`.',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'The rule will be active during this time range.' }),
                  ),
                  internalCategories: Schema.optionalKey(
                    Schema.NullOr(Schema.Struct({})).annotate({
                      description: 'Internal Categories.',
                    }),
                  ),
                  markupRange: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Struct({
                        from: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Item markup should be greater than or equal to this value.',
                          }),
                        ),
                        to: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Item markup should be less than or equal to this value.',
                          }),
                        ),
                      }),
                    ).annotate({
                      description:
                        "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                    }),
                  ),
                  stockStatuses: Schema.optionalKey(
                    Schema.NullOr(Schema.Struct({})).annotate({ description: 'Stock statuses.' }),
                  ),
                }).annotate({
                  description:
                    'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                }),
              ),
              id: Schema.optionalKey(Schema.Number.annotate({ description: 'Rule ID.' })),
            }).annotate({ description: 'Object containing a price table rule.' }),
          ).annotate({ description: 'Array of rules for the price table.' }),
        ),
        tradePolicyId: Schema.optionalKey(
          Schema.String.annotate({ description: 'Trade Policy ID (Price Table ID).' }),
        ),
      }),
    ),
  ),
})

export const getPricingPipelineCatalogPriceTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['b2c'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      percentualModifier: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Percentual modifier.' }),
      ),
      rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            context: Schema.optionalKey(
              Schema.Struct({
                brands: Schema.optionalKey(
                  Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ description: 'Brand ID.' }),
                  ).annotate({
                    description:
                      'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                  }),
                ),
                categories: Schema.optionalKey(
                  Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ description: 'Category ID.' }),
                  ).annotate({
                    description:
                      'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                  }),
                ),
                dateRange: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      from: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Date when rule will be activated. Date format: `RFC3339`.',
                        }),
                      ),
                      to: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Date when the rule will be deactivated. Date format: `RFC3339`.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'The rule will be active during this time range.' }),
                ),
                internalCategories: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description: 'Internal Categories.',
                  }),
                ),
                markupRange: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      from: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Item markup should be greater than or equal to this value.',
                        }),
                      ),
                      to: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Item markup should be less than or equal to this value.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                  }),
                ),
                stockStatuses: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({ description: 'Stock statuses.' }),
                ),
              }).annotate({
                description:
                  'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
              }),
            ),
            id: Schema.optionalKey(Schema.Number.annotate({ description: 'Rule ID.' })),
          }).annotate({ description: 'Object containing a price table rule.' }),
        ).annotate({ description: 'Array of rules for the price table.' }),
      ),
      tradePolicyId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Trade Policy ID (Price Table ID).' }),
      ),
    }),
  ),
})

export const putPricingPipelineCatalogPriceTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ priceTableId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.Array(
        Schema.Struct({
          context: Schema.Struct({
            brands: Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'Brand ID.', jsonSchemaExamples: ['421'] }),
            ).annotate({
              description:
                'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
            }),
            categories: Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'Category ID.', jsonSchemaExamples: ['209'] }),
            ).annotate({
              description:
                'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
            }),
            dateRange: Schema.Struct({
              from: Schema.String.annotate({
                description: 'Date when rule will be activated. Date format: `RFC3339`.',
                jsonSchemaExamples: ['2019-10-23T19:00:00.000Z'],
              }),
              to: Schema.String.annotate({
                description: 'Date when the rule will be deactivated. Date format: `RFC3339`.',
                jsonSchemaExamples: ['2019-10-26T00:00:00.000Z'],
              }),
            }).annotate({ description: 'The rule will be active during this time range.' }),
            internalCategories: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({
                description: 'Internal Categories.',
                jsonSchemaExamples: [null],
              }),
            ),
            markupRange: Schema.NullOr(
              Schema.Struct({
                from: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Item markup should be greater than or equal to this value.',
                  jsonSchemaExamples: [0],
                }),
                to: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Item markup should be less than or equal to this value.',
                  jsonSchemaExamples: [200],
                }),
              }),
            ).annotate({
              description:
                "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
              jsonSchemaExamples: [null],
            }),
            stockStatuses: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({
                description: 'Stock statuses.',
                jsonSchemaExamples: [null],
              }),
            ),
          }).annotate({
            description:
              'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Rule ID.',
            jsonSchemaExamples: [0],
          }),
          percentualModifier: Schema.Number.annotate({
            description: 'Percentual modifier.',
            jsonSchemaExamples: [0],
          }),
        }).annotate({ description: 'Object containing a price table rule.' }),
      ).annotate({ description: 'Array of rules for the price table.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  ),
})

export const getPricingPricesItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetpriceSchema),
})

export const putPricingPricesItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      basePrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))).annotate({
        description:
          'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
      }),
      costPrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(35))).annotate({
        description:
          'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
      }),
      fixedPrices: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            dateRange: Schema.optionalKey(
              Schema.Struct({
                from: Schema.String.annotate({
                  description: 'Start date of the price.',
                  jsonSchemaExamples: ['2021-12-30T22:00:00-03:00'],
                }),
                to: Schema.String.annotate({
                  description: 'End date of the price.',
                  jsonSchemaExamples: ['2021-12-30T22:00:00-03:00'],
                }),
              }).annotate({
                description: 'Period of time when the fixed price will be applied to the SKU.',
              }),
            ),
            listPrice: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'SKU List Fixed Price.',
                jsonSchemaExamples: [50.5],
              }),
            ),
            minQuantity: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Minimum quantity of the SKU for the fixed price to be applied.',
              jsonSchemaExamples: [2],
            }),
            tradePolicyId: Schema.String.annotate({
              description: 'Trade policy name or ID that will have the fixed price configured.',
              jsonSchemaExamples: ['1'],
            }),
            value: Schema.Number.annotate({
              description: 'Fixed price value.',
              jsonSchemaExamples: [50.5],
            }),
          }).annotate({
            description: "Array with general information about the SKU's fixed prices.",
          }),
        ),
      ),
      listPrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(50))).annotate({
        description: "SKU's suggested selling price.",
      }),
      markup: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
        .annotate({
          description:
            'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
        }),
    }),
  ),
})

export const deletePricingPricesItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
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

export const getPricingPricesItemIdComputedPriceTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['gold'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      categoryIds: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      brandId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [3] }),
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
        .annotate({ jsonSchemaExamples: [2] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getPricingPricesItemIdFixedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getPricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['gold'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const postPricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['priceTableA'] }),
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
    Schema.Array(
      Schema.Struct({
        dateRange: Schema.optionalKey(
          Schema.Struct({
            from: Schema.String.annotate({
              description: 'Start date of the price.',
              jsonSchemaExamples: ['2021-12-30T22:00:00-03:00'],
            }),
            to: Schema.String.annotate({
              description: 'End date of the price.',
              jsonSchemaExamples: ['2021-12-30T22:00:00-04:00'],
            }),
          }).annotate({
            description: 'Period of time when the fixed price will be applied to the SKU.',
          }),
        ),
        listPrice: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'SKU List Fixed Price.',
            jsonSchemaExamples: [50.5],
          }),
        ),
        minQuantity: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The minimum SKU quantity for the fixed price to be applied.',
          jsonSchemaExamples: [2],
        }),
        value: Schema.Number.annotate({
          description: 'Fixed price value.',
          jsonSchemaExamples: [50.5],
        }),
      }),
    ),
  ),
})

export const deletePricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
      priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['gold'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getPricingTablesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ description: 'Price table name.' })).annotate({
      description: 'Array of price tables.',
    }),
  ),
})
