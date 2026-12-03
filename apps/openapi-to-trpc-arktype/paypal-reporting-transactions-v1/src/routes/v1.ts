import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BalancesResponseSchema, SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ReportingTransactions: t.procedure
    .input(
      type({
        'transaction_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'transaction_type?': 'string',
        'transaction_status?': 'string',
        'transaction_amount?': 'string',
        'transaction_currency?': 'string',
        start_date: type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        end_date: type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'payment_instrument_type?': 'string',
        'store_id?': 'string',
        'terminal_id?': 'string',
        'fields?': 'string',
        'balance_affecting_records_only?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 500',
        'page?': 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingBalances: t.procedure
    .input(
      type({
        'as_of_time?': type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'currency_code?': type('string').narrow(
          (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
        ),
      }),
    )
    .output(BalancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
