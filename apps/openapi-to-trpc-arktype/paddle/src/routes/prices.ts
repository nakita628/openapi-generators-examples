import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogTypeQueryEnumSchema,
  CatalogTypeSchema,
  CustomDataSchema,
  DurationIntervalSchema,
  DurationSchema,
  MetaSchema,
  MoneySchema,
  PaginatedMetaSchema,
  PriceCreateSchema,
  PriceIncludeEnumSchema,
  PriceIncludesSchema,
  PriceListIncludeEnumSchema,
  PriceNameSchema,
  PriceQuantitySchema,
  PriceSchema,
  PriceTrialDurationUpdateSchema,
  PriceWithProductCollectionIncludesSchema,
  StatusQuerySchema,
  StatusSchema,
  TaxModeSchema,
  UnitPriceOverrideSchema,
} from '../components'

const t = initTRPC.create()

export const pricesRouter = t.router({
  getPrices: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'include?': type(PriceListIncludeEnumSchema).array(),
        'order_by?': 'string',
        'product_id?': 'string[]',
        'status?': type(StatusQuerySchema).array(),
        'recurring?': 'boolean',
        'billing_cycle.interval?': DurationIntervalSchema,
        'billing_cycle.frequency?': 'number.integer >= 1',
        'type?': CatalogTypeQueryEnumSchema,
      }),
    )
    .output(type({ data: type(PriceIncludesSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrices: t.procedure
    .input(PriceCreateSchema)
    .output(type({ data: PriceSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricesPriceId: t.procedure
    .input(type({ 'include?': type(PriceIncludeEnumSchema).array(), price_id: 'string' }))
    .output(type({ data: PriceWithProductCollectionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPricesPriceId: t.procedure
    .input(
      type({
        price_id: 'string',
        'description?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'Internal description for this price, not shown to customers. Typically notes for your team.',
          ),
        'type?': CatalogTypeSchema,
        'name?': type(PriceNameSchema).or('null'),
        'billing_cycle?': type(DurationSchema)
          .or('null')
          .describe(
            'How often this price should be charged. `null` if price is non-recurring (one-time).',
          ),
        'trial_period?': type(PriceTrialDurationUpdateSchema)
          .or('null')
          .describe(
            'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
          ),
        'tax_mode?': TaxModeSchema,
        'unit_price?': MoneySchema.describe(
          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
        ),
        'unit_price_overrides?': type(type(UnitPriceOverrideSchema).array())
          .and(type('unknown[] <= 250'))
          .describe(
            'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
          ),
        'quantity?': PriceQuantitySchema.describe(
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
        ),
        'status?': StatusSchema,
        'custom_data?': type(CustomDataSchema)
          .or('null')
          .describe('Your own structured key-value data.'),
      }),
    )
    .output(type({ data: PriceSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
