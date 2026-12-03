import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrderShipmentUpdateSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentUpdateJsonRouter = t.router({
  putOrderShipmentUpdateJson: t.procedure
    .input(OrderShipmentUpdateSchema)
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
