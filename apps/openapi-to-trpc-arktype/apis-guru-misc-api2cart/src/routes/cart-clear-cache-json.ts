import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartClearCacheJsonRouter = t.router({
  postCartClearCacheJson: t.procedure
    .input(type({ cache_type: 'string' }))
    .output(
      type({
        'result?': type({ 'cache_cleared?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
