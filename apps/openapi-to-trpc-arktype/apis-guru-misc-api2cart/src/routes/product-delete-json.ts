import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productDeleteJsonRouter = t.router({
  deleteProductDeleteJson: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'result?': type({ 'delete_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
