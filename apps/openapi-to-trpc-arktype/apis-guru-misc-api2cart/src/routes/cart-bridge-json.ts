import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartBridgeJsonRouter = t.router({
  getCartBridgeJson: t.procedure
    .output(
      type({
        'result?': type({ 'bridge?': 'string', 'store_key?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
