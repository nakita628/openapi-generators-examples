import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PostRequestSchema, PredictionResultsSchema } from '../components'

const t = initTRPC.create()

export const sentimentRouter = t.router({
  postSentiment: t.procedure
    .input(type({ 'all?': 'boolean', body: PostRequestSchema }))
    .output(PredictionResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
