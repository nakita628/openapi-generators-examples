import { initTRPC, TRPCError } from '@trpc/server'
import { SimilarityRequestSchema, SimilarityResponseSchema } from '../components'

const t = initTRPC.create()

export const similarityRouter = t.router({
  postSimilarity: t.procedure
    .input(SimilarityRequestSchema)
    .output(SimilarityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
