import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { APIResponseSimilaritySchema } from '../components'

const t = initTRPC.create()

export const similarityRouter = t.router({
  postSimilarityByContent: t.procedure
    .input(type({ 'content?': type('string').describe('Content for searching similarity.') }))
    .output(APIResponseSimilaritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimilarityBySong: t.procedure
    .input(type({ song_id: 'number.integer' }))
    .output(APIResponseSimilaritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
