import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CurrencySchema } from '../components'

const t = initTRPC.create()

export const productCurrencyListJsonRouter = t.router({
  getProductCurrencyListJson: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'count?': 'number.integer',
        'params?': 'string',
        'page_cursor?': 'string',
        'exclude?': 'string',
        'response_fields?': 'string',
        'default?': 'boolean',
        'avail?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'currency?': type(CurrencySchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
