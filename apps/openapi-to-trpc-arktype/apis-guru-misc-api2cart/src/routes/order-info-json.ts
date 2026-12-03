import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrderSchema } from '../components'

const t = initTRPC.create()

export const orderInfoJsonRouter = t.router({
  getOrderInfoJson: t.procedure
    .input(
      type({
        'order_id?': 'string',
        'id?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'store_id?': 'string',
        'enable_cache?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': OrderSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
