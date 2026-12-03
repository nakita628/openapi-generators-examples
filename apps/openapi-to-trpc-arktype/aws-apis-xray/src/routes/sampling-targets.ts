import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSamplingTargetsResultSchema, SamplingStatisticsDocumentSchema } from '../components'

const t = initTRPC.create()

export const SamplingTargetsRouter = t.router({
  postSamplingTargets: t.procedure
    .input(
      type({
        SamplingStatisticsDocuments: type(type(SamplingStatisticsDocumentSchema).array())
          .and(type('unknown[] <= 25'))
          .describe('Information about rules that the service is using to sample requests.'),
      }),
    )
    .output(GetSamplingTargetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
