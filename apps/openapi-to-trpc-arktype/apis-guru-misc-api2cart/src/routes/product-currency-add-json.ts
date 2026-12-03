import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productCurrencyAddJsonRouter = t.router({
  postProductCurrencyAddJson: t.procedure
    .input(
      type({
        iso3: 'string',
        rate: 'number',
        'name?': 'string',
        'avail?': 'boolean',
        'symbol_left?': 'string',
        'symbol_right?': 'string',
        'default?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'currency_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
