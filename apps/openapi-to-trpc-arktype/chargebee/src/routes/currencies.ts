import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  postCurrenciesSiteCurrencyIdAddSchedule: t.procedure
    .input(type({ 'site-currency-id': 'string' }))
    .output(
      type({
        scheduled_at: type('number.integer').describe(
          'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
        ),
        currency: CurrencySchema.describe('Resource object representing currency\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrencies: t.procedure
    .output(type({ currency: CurrencySchema.describe('Resource object representing currency\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurrenciesSiteCurrencyId: t.procedure
    .input(type({ 'site-currency-id': 'string' }))
    .output(type({ currency: CurrencySchema.describe('Resource object representing currency\n') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrenciesSiteCurrencyId: t.procedure
    .input(type({ 'site-currency-id': 'string' }))
    .output(type({ currency: CurrencySchema.describe('Resource object representing currency\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrenciesSiteCurrencyIdRemoveSchedule: t.procedure
    .input(type({ 'site-currency-id': 'string' }))
    .output(
      type({
        scheduled_at: type('number.integer').describe(
          'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
        ),
        currency: CurrencySchema.describe('Resource object representing currency\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurrenciesList: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      }),
    )
    .output(
      type({
        list: type(
          type({ currency: CurrencySchema.describe('Resource object representing currency') }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
