import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const basketLiveShippingServiceCreateJsonRouter = t.router({
  postBasketLiveShippingServiceCreateJson: t.procedure
    .input(type({ 'store_id?': 'string', name: 'string', callback: 'string' }))
    .output(
      type({
        'result?': type({ 'id?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
