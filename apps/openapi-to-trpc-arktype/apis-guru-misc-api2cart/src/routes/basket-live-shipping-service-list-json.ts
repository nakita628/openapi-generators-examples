import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BasketLiveShippingServiceSchema } from '../components'

const t = initTRPC.create()

export const basketLiveShippingServiceListJsonRouter = t.router({
  getBasketLiveShippingServiceListJson: t.procedure
    .input(type({ 'store_id?': 'string', 'start?': 'number.integer', 'count?': 'number.integer' }))
    .output(
      type({
        'result?': type({
          'live_shipping_services?': type(BasketLiveShippingServiceSchema).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
