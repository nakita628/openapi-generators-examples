import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseOrderShipmentListSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentListJsonRouter = t.router({
  getOrderShipmentListJson: t.procedure
    .input(
      type({
        order_id: 'string',
        'page_cursor?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'store_id?': 'string',
      }),
    )
    .output(ModelResponseOrderShipmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
