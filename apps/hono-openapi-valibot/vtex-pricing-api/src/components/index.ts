import * as v from 'valibot'

export const DateRangeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DateRange' }),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const FixedPriceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FixedPrice' }),
)

export type FixedPrice = v.InferOutput<typeof FixedPriceSchema>

export const GetcomputedpriceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Getcomputedprice' }),
)

export type Getcomputedprice = v.InferOutput<typeof GetcomputedpriceSchema>

export const GetpriceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Getprice' }),
)

export type Getprice = v.InferOutput<typeof GetpriceSchema>

export const PricingConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PricingConfiguration' }),
)

export type PricingConfiguration = v.InferOutput<typeof PricingConfigurationSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
