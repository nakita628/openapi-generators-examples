import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DateRangeSchema = v.pipe(
  v.object({
    from: v.pipe(
      v.string(),
      v.description('Indicates the date and time when the fixed price will start to be valid.'),
    ),
    to: v.pipe(
      v.string(),
      v.description(
        'Indicates the date and time from which the fixed price will no longer be valid.',
      ),
    ),
  }),
  v.description('Trade Policy Fixed Price Validity Period Object.'),
  v.metadata({ examples: [{ from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' }] }),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const FixedPriceSchema = v.pipe(
  v.object({
    dateRange: v.optional(DateRangeSchema),
    listPrice: v.pipe(v.nullable(v.number()), v.description('Trade Policy List Price Value.')),
    minQuantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Trade Policy Fixed Price Minimum Item Quantity.'),
    ),
    tradePolicyId: v.pipe(v.string(), v.description('Trade Policy ID.')),
    value: v.pipe(v.number(), v.description('Trade Policy Fixed Price Value.')),
  }),
  v.metadata({
    examples: [
      {
        dateRange: { from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' },
        listPrice: null,
        minQuantity: 1,
        tradePolicyId: '9',
        value: 300,
      },
    ],
  }),
)

export type FixedPrice = v.InferOutput<typeof FixedPriceSchema>

export const GetcomputedpriceSchema = v.pipe(
  v.object({
    costPrice: v.optional(v.pipe(v.number(), v.description('Cost price.'))),
    listPrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Trade Policy List Price, also known as "from" price.'),
    ),
    priceValidUntil: v.pipe(
      v.string(),
      v.description(
        'Date until when the computed price will be valid, due to price scheduling. If no price scheduling applies, this will be set a year from the current time.',
      ),
    ),
    sellingPrice: v.pipe(
      v.number(),
      v.description(
        'Computed Price before applying coupons, promotions and taxes. This price may change before reaching the shelf.',
      ),
    ),
    tradePolicyId: v.pipe(v.string(), v.description('Trade Policy ID.')),
  }),
  v.metadata({
    examples: [
      {
        costPrice: 76.92,
        listPrice: 30,
        priceValidUntil: '2018-12-20T18:12:14Z',
        sellingPrice: 18.9,
        tradePolicyId: '1',
      },
    ],
  }),
)

export type Getcomputedprice = v.InferOutput<typeof GetcomputedpriceSchema>

export const GetpriceSchema = v.pipe(
  v.object({
    basePrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("SKU's reference price."),
    ),
    costPrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("SKU's cost price."),
    ),
    fixedPrices: v.pipe(
      v.array(FixedPriceSchema),
      v.description(
        'The fixed price is a price that overlaps all other existing price configurations of a price table.',
      ),
    ),
    itemId: v.pipe(v.string(), v.description('SKU ID.')),
    listPrice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Suggested retail price for the SKU.'),
    ),
    markup: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Desired profit margin with the SKU's sale."),
    ),
  }),
  v.metadata({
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
  }),
)

export type Getprice = v.InferOutput<typeof GetpriceSchema>

export const PricingConfigurationSchema = v.pipe(
  v.object({
    blockAccount: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Defines if access to the Pricing APIs is blocked for external requests.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    blockedRoutes: v.optional(
      v.pipe(
        v.nullable(v.array(v.pipe(v.string(), v.description('Blocked route.')))),
        v.description('Array with all blocked routes.'),
      ),
    ),
    defaultMarkup: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Account default markup.'),
      v.metadata({ examples: [2] }),
    ),
    hasMigrated: v.pipe(
      v.boolean(),
      v.description('Defines if the account has migrated to Pricing V2.'),
      v.metadata({ examples: [true] }),
    ),
    hasOptionalBasePrice: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Defines if optional base price is allowed.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    hasPriceInheritance: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Deprecated. Use the `priceInheritance` field instead.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    migrationStatus: v.optional(
      v.pipe(
        v.string(),
        v.description('Pricing V2 migration status.'),
        v.metadata({ examples: ['Completed'] }),
      ),
    ),
    minimumMarkups: v.pipe(
      v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      v.description('Account minimum markup.'),
    ),
    priceInheritance: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Condition of price inheritance from its parent account. This field can have three possible values: `never` if the store should never inherit prices, `nonexistent` if the store should only inherit prices in case of nonexistent prices for a given product, or `always` if the store should always inherit prices, regardless of its own prices.',
        ),
        v.metadata({ examples: ['nonexistent'] }),
      ),
    ),
    priceTableLimit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Price Table Limit.'),
        v.metadata({ examples: [100] }),
      ),
    ),
    priceTableSelectionStrategy: v.pipe(
      v.optional(v.string(), 'first'),
      v.description(
        'The strategy used to get prices when there is more than one option. Possible values: `first`, `highest`, `lowest`. Default: `first`.',
      ),
      v.metadata({ examples: ['highest'] }),
    ),
    priceVariation: v.optional(
      v.pipe(
        v.partial(
          v.object({
            lowerLimit: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Lower variation limit.'),
              v.metadata({ examples: [1] }),
            ),
            upperLimit: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Upper variation limit.'),
              v.metadata({ examples: [10] }),
            ),
          }),
        ),
        v.description('Price Variation object.'),
      ),
    ),
    sellersToOverride: v.optional(
      v.pipe(v.array(v.any()), v.description('Overrides prices from sellers.')),
    ),
    tradePolicyConfigs: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              minimumMarkup: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Trade Policy Minimum Markup.'),
                v.metadata({ examples: [80] }),
              ),
              rulesShouldAffectListPrice: v.pipe(
                v.boolean(),
                v.description('Defines if the Price Rule should affect the list price too.'),
                v.metadata({ examples: [false] }),
              ),
              tradePolicyId: v.pipe(
                v.string(),
                v.description('Trade Policy ID.'),
                v.metadata({ examples: ['b2c'] }),
              ),
            }),
          ),
        ),
        v.description('Trade Policy Configurations array.'),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PricingConfiguration = v.InferOutput<typeof PricingConfigurationSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getPricingConfigHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getPricingMigrationHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getPricingPipelineCatalogHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.array(
    v.partial(
      v.object({
        percentualModifier: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Percentual modifier.'),
        ),
        rules: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  context: v.pipe(
                    v.partial(
                      v.object({
                        brands: v.pipe(
                          v.record(v.string(), v.pipe(v.string(), v.description('Brand ID.'))),
                          v.description(
                            'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                          ),
                        ),
                        categories: v.pipe(
                          v.record(v.string(), v.pipe(v.string(), v.description('Category ID.'))),
                          v.description(
                            'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                          ),
                        ),
                        dateRange: v.pipe(
                          v.nullable(
                            v.partial(
                              v.object({
                                from: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Date when rule will be activated. Date format: `RFC3339`.',
                                  ),
                                ),
                                to: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Date when the rule will be deactivated. Date format: `RFC3339`.',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description('The rule will be active during this time range.'),
                        ),
                        internalCategories: v.pipe(
                          v.nullable(v.object({})),
                          v.description('Internal Categories.'),
                        ),
                        markupRange: v.pipe(
                          v.nullable(
                            v.partial(
                              v.object({
                                from: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Item markup should be greater than or equal to this value.',
                                  ),
                                ),
                                to: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Item markup should be less than or equal to this value.',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description(
                            "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                          ),
                        ),
                        stockStatuses: v.pipe(
                          v.nullable(v.object({})),
                          v.description('Stock statuses.'),
                        ),
                      }),
                    ),
                    v.description(
                      'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                    ),
                  ),
                  id: v.pipe(v.number(), v.description('Rule ID.')),
                }),
              ),
              v.description('Object containing a price table rule.'),
            ),
          ),
          v.description('Array of rules for the price table.'),
        ),
        tradePolicyId: v.pipe(v.string(), v.description('Trade Policy ID (Price Table ID).')),
      }),
    ),
  ),
})

export const getPricingPipelineCatalogPriceTableIdHandler = defineHandler({
  param: v.object({ priceTableId: v.pipe(v.string(), v.metadata({ examples: ['b2c'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.partial(
    v.object({
      percentualModifier: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Percentual modifier.'),
      ),
      rules: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                context: v.pipe(
                  v.partial(
                    v.object({
                      brands: v.pipe(
                        v.record(v.string(), v.pipe(v.string(), v.description('Brand ID.'))),
                        v.description(
                          'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                        ),
                      ),
                      categories: v.pipe(
                        v.record(v.string(), v.pipe(v.string(), v.description('Category ID.'))),
                        v.description(
                          'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                        ),
                      ),
                      dateRange: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              from: v.pipe(
                                v.string(),
                                v.description(
                                  'Date when rule will be activated. Date format: `RFC3339`.',
                                ),
                              ),
                              to: v.pipe(
                                v.string(),
                                v.description(
                                  'Date when the rule will be deactivated. Date format: `RFC3339`.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('The rule will be active during this time range.'),
                      ),
                      internalCategories: v.pipe(
                        v.nullable(v.object({})),
                        v.description('Internal Categories.'),
                      ),
                      markupRange: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              from: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Item markup should be greater than or equal to this value.',
                                ),
                              ),
                              to: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Item markup should be less than or equal to this value.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                        ),
                      ),
                      stockStatuses: v.pipe(
                        v.nullable(v.object({})),
                        v.description('Stock statuses.'),
                      ),
                    }),
                  ),
                  v.description(
                    'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                  ),
                ),
                id: v.pipe(v.number(), v.description('Rule ID.')),
              }),
            ),
            v.description('Object containing a price table rule.'),
          ),
        ),
        v.description('Array of rules for the price table.'),
      ),
      tradePolicyId: v.pipe(v.string(), v.description('Trade Policy ID (Price Table ID).')),
    }),
  ),
})

export const putPricingPipelineCatalogPriceTableIdHandler = defineHandler({
  param: v.object({ priceTableId: v.string() }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.pipe(
    v.object({
      rules: v.pipe(
        v.array(
          v.pipe(
            v.object({
              context: v.pipe(
                v.object({
                  brands: v.pipe(
                    v.record(
                      v.string(),
                      v.pipe(
                        v.string(),
                        v.description('Brand ID.'),
                        v.metadata({ examples: ['421'] }),
                      ),
                    ),
                    v.description(
                      'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                    ),
                  ),
                  categories: v.pipe(
                    v.record(
                      v.string(),
                      v.pipe(
                        v.string(),
                        v.description('Category ID.'),
                        v.metadata({ examples: ['209'] }),
                      ),
                    ),
                    v.description(
                      'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                    ),
                  ),
                  dateRange: v.pipe(
                    v.object({
                      from: v.pipe(
                        v.string(),
                        v.description('Date when rule will be activated. Date format: `RFC3339`.'),
                        v.metadata({ examples: ['2019-10-23T19:00:00.000Z'] }),
                      ),
                      to: v.pipe(
                        v.string(),
                        v.description(
                          'Date when the rule will be deactivated. Date format: `RFC3339`.',
                        ),
                        v.metadata({ examples: ['2019-10-26T00:00:00.000Z'] }),
                      ),
                    }),
                    v.description('The rule will be active during this time range.'),
                  ),
                  internalCategories: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Internal Categories.'),
                      v.metadata({ examples: [null] }),
                    ),
                  ),
                  markupRange: v.pipe(
                    v.nullable(
                      v.object({
                        from: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Item markup should be greater than or equal to this value.',
                          ),
                          v.metadata({ examples: [0] }),
                        ),
                        to: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Item markup should be less than or equal to this value.'),
                          v.metadata({ examples: [200] }),
                        ),
                      }),
                    ),
                    v.description(
                      "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  stockStatuses: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Stock statuses.'),
                      v.metadata({ examples: [null] }),
                    ),
                  ),
                }),
                v.description(
                  'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                ),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Rule ID.'),
                v.metadata({ examples: [0] }),
              ),
              percentualModifier: v.pipe(
                v.number(),
                v.description('Percentual modifier.'),
                v.metadata({ examples: [0] }),
              ),
            }),
            v.description('Object containing a price table rule.'),
          ),
        ),
        v.description('Array of rules for the price table.'),
      ),
    }),
    v.metadata({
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
  ),
})

export const getPricingPricesItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: GetpriceSchema,
})

export const putPricingPricesItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    basePrice: v.pipe(
      v.optional(v.number(), 100),
      v.description(
        'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
      ),
    ),
    costPrice: v.pipe(
      v.optional(v.number(), 35),
      v.description(
        'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
      ),
    ),
    fixedPrices: v.optional(
      v.array(
        v.pipe(
          v.object({
            dateRange: v.optional(
              v.pipe(
                v.object({
                  from: v.pipe(
                    v.string(),
                    v.description('Start date of the price.'),
                    v.metadata({ examples: ['2021-12-30T22:00:00-03:00'] }),
                  ),
                  to: v.pipe(
                    v.string(),
                    v.description('End date of the price.'),
                    v.metadata({ examples: ['2021-12-30T22:00:00-03:00'] }),
                  ),
                }),
                v.description('Period of time when the fixed price will be applied to the SKU.'),
              ),
            ),
            listPrice: v.optional(
              v.pipe(
                v.number(),
                v.description('SKU List Fixed Price.'),
                v.metadata({ examples: [50.5] }),
              ),
            ),
            minQuantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Minimum quantity of the SKU for the fixed price to be applied.'),
              v.metadata({ examples: [2] }),
            ),
            tradePolicyId: v.pipe(
              v.string(),
              v.description('Trade policy name or ID that will have the fixed price configured.'),
              v.metadata({ examples: ['1'] }),
            ),
            value: v.pipe(
              v.number(),
              v.description('Fixed price value.'),
              v.metadata({ examples: [50.5] }),
            ),
          }),
          v.description("Array with general information about the SKU's fixed prices."),
        ),
      ),
    ),
    listPrice: v.pipe(v.optional(v.number(), 50), v.description("SKU's suggested selling price.")),
    markup: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 30),
      v.description(
        'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
      ),
    ),
  }),
})

export const deletePricingPricesItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getPricingPricesItemIdComputedPriceTableIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
  }),
  query: v.object({
    categoryIds: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    brandId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [3] }),
    ),
    quantity: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [2] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getPricingPricesItemIdFixedHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const getPricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const postPricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    priceTableId: v.pipe(v.string(), v.metadata({ examples: ['priceTableA'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.array(
    v.object({
      dateRange: v.optional(
        v.pipe(
          v.object({
            from: v.pipe(
              v.string(),
              v.description('Start date of the price.'),
              v.metadata({ examples: ['2021-12-30T22:00:00-03:00'] }),
            ),
            to: v.pipe(
              v.string(),
              v.description('End date of the price.'),
              v.metadata({ examples: ['2021-12-30T22:00:00-04:00'] }),
            ),
          }),
          v.description('Period of time when the fixed price will be applied to the SKU.'),
        ),
      ),
      listPrice: v.optional(
        v.pipe(
          v.number(),
          v.description('SKU List Fixed Price.'),
          v.metadata({ examples: [50.5] }),
        ),
      ),
      minQuantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum SKU quantity for the fixed price to be applied.'),
        v.metadata({ examples: [2] }),
      ),
      value: v.pipe(
        v.number(),
        v.description('Fixed price value.'),
        v.metadata({ examples: [50.5] }),
      ),
    }),
  ),
})

export const deletePricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [1] }),
    ),
    priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getPricingTablesHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.pipe(
    v.array(v.pipe(v.string(), v.description('Price table name.'))),
    v.description('Array of price tables.'),
  ),
})
