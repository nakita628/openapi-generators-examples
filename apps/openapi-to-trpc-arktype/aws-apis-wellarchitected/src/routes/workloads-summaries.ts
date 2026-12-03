import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListWorkloadsOutputSchema } from '../components'

const t = initTRPC.create()

export const workloadsSummariesRouter = t.router({
  postWorkloadsSummaries: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'WorkloadNamePrefix?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'An optional string added to the beginning of each workload name returned in the results.',
          ),
      }),
    )
    .output(ListWorkloadsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
