import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSamplingStatisticSummariesResultSchema } from '../components'

const t = initTRPC.create()

export const SamplingStatisticSummariesRouter = t.router({
  postSamplingStatisticSummaries: t.procedure
    .input(type({ 'NextToken?': 'string' }))
    .output(GetSamplingStatisticSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
