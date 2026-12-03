import { Effect, Schema } from 'effect'

export const DateRangeSchema = Schema.Struct({
  from: Schema.String.annotate({
    description: 'Indicates the date and time when the fixed price will start to be valid.',
  }),
  to: Schema.String.annotate({
    description: 'Indicates the date and time from which the fixed price will no longer be valid.',
  }),
})
  .annotate({
    description: 'Trade Policy Fixed Price Validity Period Object.',
    jsonSchemaExamples: [{ from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' }],
  })
  .annotate({ identifier: 'DateRange' })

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
})
  .annotate({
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
  .annotate({ identifier: 'FixedPrice' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Getcomputedprice' })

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
})
  .annotate({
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
  .annotate({ identifier: 'Getprice' })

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
})
  .annotate({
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
  .annotate({ identifier: 'PricingConfiguration' })

export type PricingConfiguration = Schema.Schema.Type<typeof PricingConfigurationSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
