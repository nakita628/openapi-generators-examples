import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseOrderTransactionListSchema } from '../components'

const t = initTRPC.create()

export const orderTransactionListJsonRouter = t.router({
  getOrderTransactionListJson: t.procedure
    .input(
      type({
        'count?': 'number.integer',
        order_ids: 'string',
        'store_id?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'page_cursor?': 'string',
      }),
    )
    .output(ModelResponseOrderTransactionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
