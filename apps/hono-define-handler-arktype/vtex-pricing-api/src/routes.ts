import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DateRangeSchema = type({
  from: type('string').describe(
    'Indicates the date and time when the fixed price will start to be valid.',
  ),
  to: type('string').describe(
    'Indicates the date and time from which the fixed price will no longer be valid.',
  ),
}).describe('Trade Policy Fixed Price Validity Period Object.')

export type DateRange = typeof DateRangeSchema.infer

export const FixedPriceSchema = type({
  'dateRange?': DateRangeSchema,
  listPrice: type('number | null').describe('Trade Policy List Price Value.'),
  minQuantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Trade Policy Fixed Price Minimum Item Quantity.',
  ),
  tradePolicyId: type('string').describe('Trade Policy ID.'),
  value: type('number').describe('Trade Policy Fixed Price Value.'),
})

export type FixedPrice = typeof FixedPriceSchema.infer

export const GetcomputedpriceSchema = type({
  'costPrice?': type('number').describe('Cost price.'),
  listPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Trade Policy List Price, also known as "from" price.',
  ),
  priceValidUntil: type('string').describe(
    'Date until when the computed price will be valid, due to price scheduling. If no price scheduling applies, this will be set a year from the current time.',
  ),
  sellingPrice: type('number').describe(
    'Computed Price before applying coupons, promotions and taxes. This price may change before reaching the shelf.',
  ),
  tradePolicyId: type('string').describe('Trade Policy ID.'),
})

export type Getcomputedprice = typeof GetcomputedpriceSchema.infer

export const GetpriceSchema = type({
  basePrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "SKU's reference price.",
  ),
  costPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "SKU's cost price.",
  ),
  fixedPrices: type(FixedPriceSchema)
    .array()
    .describe(
      'The fixed price is a price that overlaps all other existing price configurations of a price table.',
    ),
  itemId: type('string').describe('SKU ID.'),
  listPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Suggested retail price for the SKU.',
  ),
  markup: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Desired profit margin with the SKU's sale.",
  ),
})

export type Getprice = typeof GetpriceSchema.infer

export const PricingConfigurationSchema = type({
  'blockAccount?': type('boolean').describe(
    'Defines if access to the Pricing APIs is blocked for external requests.',
  ),
  'blockedRoutes?': type(type(type('string').describe('Blocked route.')).array())
    .or('null')
    .describe('Array with all blocked routes.'),
  defaultMarkup: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Account default markup.',
  ),
  hasMigrated: type('boolean').describe('Defines if the account has migrated to Pricing V2.'),
  'hasOptionalBasePrice?': type('boolean').describe('Defines if optional base price is allowed.'),
  'hasPriceInheritance?': type('boolean').describe(
    'Deprecated. Use the `priceInheritance` field instead.',
  ),
  'migrationStatus?': type('string').describe('Pricing V2 migration status.'),
  minimumMarkups: type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe('Account minimum markup.'),
  'priceInheritance?': type('string').describe(
    'Condition of price inheritance from its parent account. This field can have three possible values: `never` if the store should never inherit prices, `nonexistent` if the store should only inherit prices in case of nonexistent prices for a given product, or `always` if the store should always inherit prices, regardless of its own prices.',
  ),
  'priceTableLimit?': type('number.integer | null').describe('Price Table Limit.'),
  'priceTableSelectionStrategy?': type('string').describe(
    'The strategy used to get prices when there is more than one option. Possible values: `first`, `highest`, `lowest`. Default: `first`.',
  ),
  'priceVariation?': type({
    'lowerLimit?': type('number.integer | null').describe('Lower variation limit.'),
    'upperLimit?': type('number.integer | null').describe('Upper variation limit.'),
  }).describe('Price Variation object.'),
  'sellersToOverride?': type('unknown[]').describe('Overrides prices from sellers.'),
  'tradePolicyConfigs?': type(
    type({
      'minimumMarkup?': type('number.integer').describe('Trade Policy Minimum Markup.'),
      'rulesShouldAffectListPrice?': type('boolean').describe(
        'Defines if the Price Rule should affect the list price too.',
      ),
      'tradePolicyId?': type('string').describe('Trade Policy ID.'),
    }),
  )
    .array()
    .describe('Trade Policy Configurations array.'),
})

export type PricingConfiguration = typeof PricingConfigurationSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getPricingConfigHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getPricingMigrationHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getPricingPipelineCatalogHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'percentualModifier?': type('number.integer').describe('Percentual modifier.'),
        'rules?': type(
          type({
            'context?': type({
              'brands?': type({ '[string]': type('string').describe('Brand ID.') }).describe(
                'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
              ),
              'categories?': type({ '[string]': type('string').describe('Category ID.') }).describe(
                'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
              ),
              'dateRange?': type(
                type({
                  'from?': type('string').describe(
                    'Date when rule will be activated. Date format: `RFC3339`.',
                  ),
                  'to?': type('string').describe(
                    'Date when the rule will be deactivated. Date format: `RFC3339`.',
                  ),
                }),
              )
                .or('null')
                .describe('The rule will be active during this time range.'),
              'internalCategories?': type(type({})).or('null').describe('Internal Categories.'),
              'markupRange?': type(
                type({
                  'from?': type('number.integer').describe(
                    'Item markup should be greater than or equal to this value.',
                  ),
                  'to?': type('number.integer').describe(
                    'Item markup should be less than or equal to this value.',
                  ),
                }),
              )
                .or('null')
                .describe(
                  "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                ),
              'stockStatuses?': type(type({})).or('null').describe('Stock statuses.'),
            }).describe(
              'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
            ),
            'id?': type('number').describe('Rule ID.'),
          }).describe('Object containing a price table rule.'),
        )
          .array()
          .describe('Array of rules for the price table.'),
        'tradePolicyId?': type('string').describe('Trade Policy ID (Price Table ID).'),
      }),
    ).array()['~standard'],
  },
})

export const getPricingPipelineCatalogPriceTableIdHandler = defineHandler({
  param: { '~standard': type({ priceTableId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'percentualModifier?': type('number.integer').describe('Percentual modifier.'),
      'rules?': type(
        type({
          'context?': type({
            'brands?': type({ '[string]': type('string').describe('Brand ID.') }).describe(
              'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
            ),
            'categories?': type({ '[string]': type('string').describe('Category ID.') }).describe(
              'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
            ),
            'dateRange?': type(
              type({
                'from?': type('string').describe(
                  'Date when rule will be activated. Date format: `RFC3339`.',
                ),
                'to?': type('string').describe(
                  'Date when the rule will be deactivated. Date format: `RFC3339`.',
                ),
              }),
            )
              .or('null')
              .describe('The rule will be active during this time range.'),
            'internalCategories?': type(type({})).or('null').describe('Internal Categories.'),
            'markupRange?': type(
              type({
                'from?': type('number.integer').describe(
                  'Item markup should be greater than or equal to this value.',
                ),
                'to?': type('number.integer').describe(
                  'Item markup should be less than or equal to this value.',
                ),
              }),
            )
              .or('null')
              .describe(
                "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
              ),
            'stockStatuses?': type(type({})).or('null').describe('Stock statuses.'),
          }).describe(
            'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
          ),
          'id?': type('number').describe('Rule ID.'),
        }).describe('Object containing a price table rule.'),
      )
        .array()
        .describe('Array of rules for the price table.'),
      'tradePolicyId?': type('string').describe('Trade Policy ID (Price Table ID).'),
    })['~standard'],
  },
})

export const putPricingPipelineCatalogPriceTableIdHandler = defineHandler({
  param: { '~standard': type({ priceTableId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      rules: type(
        type({
          context: type({
            brands: type({ '[string]': type('string').describe('Brand ID.') }).describe(
              'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
            ),
            categories: type({ '[string]': type('string').describe('Category ID.') }).describe(
              'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
            ),
            dateRange: type({
              from: type('string').describe(
                'Date when rule will be activated. Date format: `RFC3339`.',
              ),
              to: type('string').describe(
                'Date when the rule will be deactivated. Date format: `RFC3339`.',
              ),
            }).describe('The rule will be active during this time range.'),
            'internalCategories?': type(type({})).or('null').describe('Internal Categories.'),
            markupRange: type(
              type({
                from: type('number.integer').describe(
                  'Item markup should be greater than or equal to this value.',
                ),
                to: type('number.integer').describe(
                  'Item markup should be less than or equal to this value.',
                ),
              }),
            )
              .or('null')
              .describe(
                "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
              ),
            'stockStatuses?': type(type({})).or('null').describe('Stock statuses.'),
          }).describe(
            'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
          ),
          id: type('number.integer').describe('Rule ID.'),
          percentualModifier: type('number').describe('Percentual modifier.'),
        }).describe('Object containing a price table rule.'),
      )
        .array()
        .describe('Array of rules for the price table.'),
    })['~standard'],
  },
})

export const getPricingPricesItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': GetpriceSchema['~standard'] },
})

export const putPricingPricesItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
      basePrice: type('number').describe(
        'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
      ),
      'costPrice?': type('number').describe(
        'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
      ),
      'fixedPrices?': type(
        type({
          'dateRange?': type({
            from: type('string').describe('Start date of the price.'),
            to: type('string').describe('End date of the price.'),
          }).describe('Period of time when the fixed price will be applied to the SKU.'),
          'listPrice?': type('number').describe('SKU List Fixed Price.'),
          minQuantity: type('number.integer').describe(
            'Minimum quantity of the SKU for the fixed price to be applied.',
          ),
          tradePolicyId: type('string').describe(
            'Trade policy name or ID that will have the fixed price configured.',
          ),
          value: type('number').describe('Fixed price value.'),
        }).describe("Array with general information about the SKU's fixed prices."),
      ).array(),
      listPrice: type('number').describe("SKU's suggested selling price."),
      markup: type('number.integer').describe(
        'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
      ),
    })['~standard'],
  },
})

export const deletePricingPricesItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getPricingPricesItemIdComputedPriceTableIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      priceTableId: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      categoryIds: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      brandId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      quantity: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getPricingPricesItemIdFixedHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getPricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      priceTableId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postPricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      priceTableId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        'dateRange?': type({
          from: type('string').describe('Start date of the price.'),
          to: type('string').describe('End date of the price.'),
        }).describe('Period of time when the fixed price will be applied to the SKU.'),
        'listPrice?': type('number').describe('SKU List Fixed Price.'),
        minQuantity: type('number.integer').describe(
          'The minimum SKU quantity for the fixed price to be applied.',
        ),
        value: type('number').describe('Fixed price value.'),
      }),
    ).array()['~standard'],
  },
})

export const deletePricingPricesItemIdFixedPriceTableIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      priceTableId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getPricingTablesHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(type('string').describe('Price table name.'))
      .array()
      .describe('Array of price tables.')['~standard'],
  },
})
