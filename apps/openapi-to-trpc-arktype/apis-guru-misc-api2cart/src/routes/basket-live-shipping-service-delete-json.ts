import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const basketLiveShippingServiceDeleteJsonRouter = t.router({
  deleteBasketLiveShippingServiceDeleteJson: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(
      type({
        'result?': type({ 'status?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
