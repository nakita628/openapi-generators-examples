import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetInsightEventsResultSchema } from '../components'

const t = initTRPC.create()

export const InsightEventsRouter = t.router({
  postInsightEvents: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InsightId: type('string')
          .and(
            /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
          )
          .describe(
            "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
          ),
      }),
    )
    .output(GetInsightEventsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
