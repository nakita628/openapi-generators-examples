import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const orderShipmentDeleteJsonRouter = t.router({
  deleteOrderShipmentDeleteJson: t.procedure
    .input(type({ shipment_id: 'string', order_id: 'string', 'store_id?': 'string' }))
    .output(
      type({
        'result?': type({ 'status?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
