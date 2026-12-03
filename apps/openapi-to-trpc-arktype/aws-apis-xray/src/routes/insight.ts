import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetInsightResultSchema } from '../components'

const t = initTRPC.create()

export const InsightRouter = t.router({
  postInsight: t.procedure
    .input(
      type({
        InsightId: type('string')
          .and(
            /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
          )
          .describe(
            "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
          ),
      }),
    )
    .output(GetInsightResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
