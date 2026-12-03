import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartDisconnectJsonRouter = t.router({
  getCartDisconnectJson: t.procedure
    .input(type({ 'delete_bridge?': 'boolean' }))
    .output(
      type({
        'result?': type({ 'connection?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
