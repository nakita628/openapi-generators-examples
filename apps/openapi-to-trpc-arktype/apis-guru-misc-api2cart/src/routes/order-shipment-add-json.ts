import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrderShipmentAddSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentAddJsonRouter = t.router({
  postOrderShipmentAddJson: t.procedure
    .input(OrderShipmentAddSchema)
    .output(
      type({
        'result?': type({ 'shipment_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
