import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductReviewSchema } from '../components'

const t = initTRPC.create()

export const productReviewListJsonRouter = t.router({
  getProductReviewListJson: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'page_cursor?': 'string',
        'count?': 'number.integer',
        product_id: 'string',
        'ids?': 'string',
        'store_id?': 'string',
        'status?': 'string',
        'params?': 'string',
        'exclude?': 'string',
        'response_fields?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({
          'reviews?': type(ProductReviewSchema).array(),
          'total_count?': 'number.integer',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
