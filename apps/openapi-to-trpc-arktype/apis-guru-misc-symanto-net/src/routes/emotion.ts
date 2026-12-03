import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PostRequestSchema, PredictionResultsSchema } from '../components'

const t = initTRPC.create()

export const emotionRouter = t.router({
  postEmotion: t.procedure
    .input(type({ 'all?': 'boolean', body: PostRequestSchema }))
    .output(PredictionResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
