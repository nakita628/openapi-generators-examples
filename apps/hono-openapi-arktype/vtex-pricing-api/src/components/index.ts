import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DateRangeSchema = type({
  from: type('string').describe(
    'Indicates the date and time when the fixed price will start to be valid.',
  ),
  to: type('string').describe(
    'Indicates the date and time from which the fixed price will no longer be valid.',
  ),
})
  .describe('Trade Policy Fixed Price Validity Period Object.')
  .configure({ ref: 'DateRange' })

export type DateRange = typeof DateRangeSchema.infer

export const FixedPriceSchema = type({
  'dateRange?': DateRangeSchema,
  listPrice: type('number | null').describe('Trade Policy List Price Value.'),
  minQuantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Trade Policy Fixed Price Minimum Item Quantity.',
  ),
  tradePolicyId: type('string').describe('Trade Policy ID.'),
  value: type('number').describe('Trade Policy Fixed Price Value.'),
}).configure({ ref: 'FixedPrice' })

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
}).configure({ ref: 'Getcomputedprice' })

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
}).configure({ ref: 'Getprice' })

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
}).configure({ ref: 'PricingConfiguration' })

export type PricingConfiguration = typeof PricingConfigurationSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
