import { Type, type Static } from 'typebox'

export const DateRangeSchema = Type.Object(
  {
    from: Type.String({
      description: 'Indicates the date and time when the fixed price will start to be valid.',
    }),
    to: Type.String({
      description:
        'Indicates the date and time from which the fixed price will no longer be valid.',
    }),
  },
  {
    ref: 'DateRange',
    description: 'Trade Policy Fixed Price Validity Period Object.',
    examples: [{ from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' }],
  },
)

export type DateRange = Static<typeof DateRangeSchema>

export const FixedPriceSchema = Type.Object(
  {
    dateRange: Type.Optional(DateRangeSchema),
    listPrice: Type.Union([
      Type.Number({ description: 'Trade Policy List Price Value.' }),
      Type.Null(),
    ]),
    minQuantity: Type.Integer({ description: 'Trade Policy Fixed Price Minimum Item Quantity.' }),
    tradePolicyId: Type.String({ description: 'Trade Policy ID.' }),
    value: Type.Number({ description: 'Trade Policy Fixed Price Value.' }),
  },
  {
    ref: 'FixedPrice',
    examples: [
      {
        dateRange: { from: '2017-12-07T14:30:00Z', to: '2017-12-30T14:30:00Z' },
        listPrice: null,
        minQuantity: 1,
        tradePolicyId: '9',
        value: 300,
      },
    ],
  },
)

export type FixedPrice = Static<typeof FixedPriceSchema>

export const GetcomputedpriceSchema = Type.Object(
  {
    costPrice: Type.Optional(Type.Number({ description: 'Cost price.' })),
    listPrice: Type.Integer({
      description: 'Trade Policy List Price, also known as "from" price.',
    }),
    priceValidUntil: Type.String({
      description:
        'Date until when the computed price will be valid, due to price scheduling. If no price scheduling applies, this will be set a year from the current time.',
    }),
    sellingPrice: Type.Number({
      description:
        'Computed Price before applying coupons, promotions and taxes. This price may change before reaching the shelf.',
    }),
    tradePolicyId: Type.String({ description: 'Trade Policy ID.' }),
  },
  {
    ref: 'Getcomputedprice',
    examples: [
      {
        costPrice: 76.92,
        listPrice: 30,
        priceValidUntil: '2018-12-20T18:12:14Z',
        sellingPrice: 18.9,
        tradePolicyId: '1',
      },
    ],
  },
)

export type Getcomputedprice = Static<typeof GetcomputedpriceSchema>

export const GetpriceSchema = Type.Object(
  {
    basePrice: Type.Integer({ description: "SKU's reference price." }),
    costPrice: Type.Integer({ description: "SKU's cost price." }),
    fixedPrices: Type.Array(FixedPriceSchema, {
      description:
        'The fixed price is a price that overlaps all other existing price configurations of a price table.',
    }),
    itemId: Type.String({ description: 'SKU ID.' }),
    listPrice: Type.Integer({ description: 'Suggested retail price for the SKU.' }),
    markup: Type.Integer({ description: "Desired profit margin with the SKU's sale." }),
  },
  {
    ref: 'Getprice',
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
  },
)

export type Getprice = Static<typeof GetpriceSchema>

export const PricingConfigurationSchema = Type.Object(
  {
    blockAccount: Type.Optional(
      Type.Boolean({
        description: 'Defines if access to the Pricing APIs is blocked for external requests.',
        examples: [false],
      }),
    ),
    blockedRoutes: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ description: 'Blocked route.' }), {
          description: 'Array with all blocked routes.',
        }),
        Type.Null(),
      ]),
    ),
    defaultMarkup: Type.Integer({ description: 'Account default markup.', examples: [2] }),
    hasMigrated: Type.Boolean({
      description: 'Defines if the account has migrated to Pricing V2.',
      examples: [true],
    }),
    hasOptionalBasePrice: Type.Optional(
      Type.Boolean({
        description: 'Defines if optional base price is allowed.',
        examples: [false],
      }),
    ),
    hasPriceInheritance: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use the `priceInheritance` field instead.',
        deprecated: true,
      }),
    ),
    migrationStatus: Type.Optional(
      Type.String({ description: 'Pricing V2 migration status.', examples: ['Completed'] }),
    ),
    minimumMarkups: Type.Record(Type.String(), Type.Integer(), {
      description: 'Account minimum markup.',
    }),
    priceInheritance: Type.Optional(
      Type.String({
        description:
          'Condition of price inheritance from its parent account. This field can have three possible values: `never` if the store should never inherit prices, `nonexistent` if the store should only inherit prices in case of nonexistent prices for a given product, or `always` if the store should always inherit prices, regardless of its own prices.',
        examples: ['nonexistent'],
      }),
    ),
    priceTableLimit: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Price Table Limit.', examples: [100] }),
        Type.Null(),
      ]),
    ),
    priceTableSelectionStrategy: Type.Optional(
      Type.String({
        description:
          'The strategy used to get prices when there is more than one option. Possible values: `first`, `highest`, `lowest`. Default: `first`.',
        examples: ['highest'],
        default: 'first',
      }),
    ),
    priceVariation: Type.Optional(
      Type.Object(
        {
          lowerLimit: Type.Optional(
            Type.Union([
              Type.Integer({ description: 'Lower variation limit.', examples: [1] }),
              Type.Null(),
            ]),
          ),
          upperLimit: Type.Optional(
            Type.Union([
              Type.Integer({ description: 'Upper variation limit.', examples: [10] }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Price Variation object.' },
      ),
    ),
    sellersToOverride: Type.Optional(
      Type.Array(Type.Any(), { description: 'Overrides prices from sellers.' }),
    ),
    tradePolicyConfigs: Type.Optional(
      Type.Array(
        Type.Object({
          minimumMarkup: Type.Optional(
            Type.Integer({ description: 'Trade Policy Minimum Markup.', examples: [80] }),
          ),
          rulesShouldAffectListPrice: Type.Optional(
            Type.Boolean({
              description: 'Defines if the Price Rule should affect the list price too.',
              examples: [false],
            }),
          ),
          tradePolicyId: Type.Optional(
            Type.String({ description: 'Trade Policy ID.', examples: ['b2c'] }),
          ),
        }),
        { description: 'Trade Policy Configurations array.' },
      ),
    ),
  },
  {
    ref: 'PricingConfiguration',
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
  },
)

export type PricingConfiguration = Static<typeof PricingConfigurationSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
