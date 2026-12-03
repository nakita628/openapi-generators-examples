import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReviewSegmentResponseSchema } from '../components'

const t = initTRPC.create()

export const reviewIdsRouter = t.router({
  getReviewIds: t.procedure
    .input(type({ ids: 'string' }))
    .output(type(ReviewSegmentResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
