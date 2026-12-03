import { t } from 'elysia'

export const DateRangeSchema = t.Object(
  {
    from: t.String({
      description: 'Indicates the date and time when the fixed price will start to be valid.',
    }),
    to: t.String({
      description:
        'Indicates the date and time from which the fixed price will no longer be valid.',
    }),
  },
  {
    example: { from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' },
    title: 'dateRange',
    description: 'Trade Policy Fixed Price Validity Period Object.',
  },
)

export const FixedPriceSchema = t.Object(
  {
    dateRange: t.Optional(DateRangeSchema),
    listPrice: t.Union([t.Number({ description: 'Trade Policy List Price Value.' }), t.Null()]),
    minQuantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Trade Policy Fixed Price Minimum Item Quantity.',
    }),
    tradePolicyId: t.String({ description: 'Trade Policy ID.' }),
    value: t.Number({ description: 'Trade Policy Fixed Price Value.' }),
  },
  {
    example: {
      dateRange: { from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' },
      listPrice: null,
      minQuantity: 1,
      tradePolicyId: '9',
      value: 300,
    },
    title: 'FixedPrice',
  },
)

export const GetcomputedpriceSchema = t.Object(
  {
    costPrice: t.Optional(t.Number({ description: 'Cost price.' })),
    listPrice: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Trade Policy List Price, also known as "from" price.',
    }),
    priceValidUntil: t.String({
      description:
        'Date until when the computed price will be valid, due to price scheduling. If no price scheduling applies, this will be set a year from the current time.',
    }),
    sellingPrice: t.Number({
      description:
        'Computed Price before applying coupons, promotions and taxes. This price may change before reaching the shelf.',
    }),
    tradePolicyId: t.String({ description: 'Trade Policy ID.' }),
  },
  {
    example: {
      costPrice: 76.92,
      listPrice: 30,
      priceValidUntil: '2018-12-20T18:12:14Z',
      sellingPrice: 18.9,
      tradePolicyId: '1',
    },
    title: 'Get Computed Price response',
  },
)

export const GetpriceSchema = t.Object(
  {
    basePrice: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "SKU's reference price.",
    }),
    costPrice: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "SKU's cost price.",
    }),
    fixedPrices: t.Array(FixedPriceSchema, {
      description:
        'The fixed price is a price that overlaps all other existing price configurations of a price table.',
    }),
    itemId: t.String({ description: 'SKU ID.' }),
    listPrice: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Suggested retail price for the SKU.',
    }),
    markup: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Desired profit margin with the SKU's sale.",
    }),
  },
  {
    example: {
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
    title: 'Get Price response',
  },
)

export const PricingConfigurationSchema = t.Object(
  {
    blockAccount: t.Optional(
      t.Boolean({
        example: false,
        description: 'Defines if access to the Pricing APIs is blocked for external requests.',
      }),
    ),
    blockedRoutes: t.Optional(
      t.Union([
        t.Array(t.String({ description: 'Blocked route.' }), {
          description: 'Array with all blocked routes.',
        }),
        t.Null(),
      ]),
    ),
    defaultMarkup: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2,
      description: 'Account default markup.',
    }),
    hasMigrated: t.Boolean({
      example: true,
      description: 'Defines if the account has migrated to Pricing V2.',
    }),
    hasOptionalBasePrice: t.Optional(
      t.Boolean({ example: false, description: 'Defines if optional base price is allowed.' }),
    ),
    hasPriceInheritance: t.Optional(
      t.Boolean({
        description: 'Deprecated. Use the `priceInheritance` field instead.',
        deprecated: true,
      }),
    ),
    migrationStatus: t.Optional(
      t.String({ example: 'Completed', description: 'Pricing V2 migration status.' }),
    ),
    minimumMarkups: t.Record(
      t.String(),
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      { description: 'Account minimum markup.' },
    ),
    priceInheritance: t.Optional(
      t.String({
        example: 'nonexistent',
        description:
          'Condition of price inheritance from its parent account. This field can have three possible values: `never` if the store should never inherit prices, `nonexistent` if the store should only inherit prices in case of nonexistent prices for a given product, or `always` if the store should always inherit prices, regardless of its own prices.',
      }),
    ),
    priceTableLimit: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 100, description: 'Price Table Limit.' }),
        t.Null(),
      ]),
    ),
    priceTableSelectionStrategy: t.Optional(
      t.String({
        example: 'highest',
        description:
          'The strategy used to get prices when there is more than one option. Possible values: `first`, `highest`, `lowest`. Default: `first`.',
        default: 'first',
      }),
    ),
    priceVariation: t.Optional(
      t.Object(
        {
          lowerLimit: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description: 'Lower variation limit.',
              }),
              t.Null(),
            ]),
          ),
          upperLimit: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 10,
                description: 'Upper variation limit.',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Price Variation object.' },
      ),
    ),
    sellersToOverride: t.Optional(
      t.Array(t.Unknown(), { description: 'Overrides prices from sellers.' }),
    ),
    tradePolicyConfigs: t.Optional(
      t.Array(
        t.Object({
          minimumMarkup: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 80,
              description: 'Trade Policy Minimum Markup.',
            }),
          ),
          rulesShouldAffectListPrice: t.Optional(
            t.Boolean({
              example: false,
              description: 'Defines if the Price Rule should affect the list price too.',
            }),
          ),
          tradePolicyId: t.Optional(t.String({ example: 'b2c', description: 'Trade Policy ID.' })),
        }),
        { description: 'Trade Policy Configurations array.' },
      ),
    ),
  },
  {
    example: {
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
    title: 'Pricing Configuration response',
  },
)
