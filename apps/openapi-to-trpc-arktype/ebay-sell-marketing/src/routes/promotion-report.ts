import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PromotionsReportPagedCollectionSchema } from '../components'

const t = initTRPC.create()

export const promotionReportRouter = t.router({
  getPromotionReport: t.procedure
    .input(
      type({
        'limit?': 'string',
        marketplace_id: 'string',
        'offset?': 'string',
        'promotion_status?': 'string',
        'promotion_type?': 'string',
        'q?': 'string',
      }),
    )
    .output(PromotionsReportPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
