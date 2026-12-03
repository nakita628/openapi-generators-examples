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
  .meta({ ref: 'DateRange' })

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
  .meta({ ref: 'FixedPrice' })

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
  .meta({ ref: 'Getcomputedprice' })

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
  .meta({ ref: 'Getprice' })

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
  .meta({ ref: 'PricingConfiguration' })

export type PricingConfiguration = z.infer<typeof PricingConfigurationSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
