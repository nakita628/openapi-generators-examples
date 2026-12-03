import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseCartCouponListSchema } from '../components'

const t = initTRPC.create()

export const cartCouponListJsonRouter = t.router({
  getCartCouponListJson: t.procedure
    .input(
      type({
        'page_cursor?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'coupons_ids?': 'string',
        'store_id?': 'string',
        'date_start_from?': 'string',
        'date_start_to?': 'string',
        'date_end_from?': 'string',
        'date_end_to?': 'string',
        'avail?': 'boolean',
        'lang_id?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
      }),
    )
    .output(ModelResponseCartCouponListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
