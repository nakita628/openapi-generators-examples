import { initTRPC, TRPCError } from '@trpc/server'
import { GenericResponseSchema, ReviewModifyMultipleBodySchema } from '../components'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  postReviewsViewed: t.procedure
    .input(ReviewModifyMultipleBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviewsDelete: t.procedure
    .input(ReviewModifyMultipleBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
