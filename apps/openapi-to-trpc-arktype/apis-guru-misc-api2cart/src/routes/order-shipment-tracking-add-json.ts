import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrderShipmentTrackingAddSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentTrackingAddJsonRouter = t.router({
  postOrderShipmentTrackingAddJson: t.procedure
    .input(OrderShipmentTrackingAddSchema)
    .output(
      type({
        'result?': type({ 'tracking_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
