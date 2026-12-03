import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ItemsPagedCollectionSchema, PromotionsPagedCollectionSchema } from '../components'

const t = initTRPC.create()

export const promotionRouter = t.router({
  getPromotion: t.procedure
    .input(
      type({
        'limit?': 'string',
        marketplace_id: 'string',
        'offset?': 'string',
        'promotion_status?': 'string',
        'promotion_type?': 'string',
        'q?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PromotionsPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPromotionPromotionIdGetListingSet: t.procedure
    .input(
      type({
        'limit?': 'string',
        'offset?': 'string',
        promotion_id: 'string',
        'q?': 'string',
        'sort?': 'string',
        'status?': 'string',
      }),
    )
    .output(ItemsPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionPromotionIdPause: t.procedure
    .input(type({ promotion_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionPromotionIdResume: t.procedure
    .input(type({ promotion_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
