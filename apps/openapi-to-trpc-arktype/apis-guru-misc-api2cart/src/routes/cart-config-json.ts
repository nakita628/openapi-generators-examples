import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartConfigJsonRouter = t.router({
  getCartConfigJson: t.procedure
    .input(type({ 'params?': 'string', 'exclude?': 'string' }))
    .output(
      type({
        'result?': type({
          'db_prefix?': 'string',
          'store_name?': 'string',
          'store_url?': 'string',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
