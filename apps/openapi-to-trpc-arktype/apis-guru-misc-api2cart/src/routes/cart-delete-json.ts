import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartDeleteJsonRouter = t.router({
  deleteCartDeleteJson: t.procedure
    .input(type({ 'delete_bridge?': 'boolean' }))
    .output(
      type({
        'result?': type({ 'store?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
