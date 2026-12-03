import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetQueryResultsOutputSchema, QueryExecutionIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetQueryResultsRouter = t.router({
  postXAmzTargetAmazonAthenaGetQueryResults: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        QueryExecutionId: type(QueryExecutionIdSchema).and(
          type('unknown').describe('The unique ID of the query execution.'),
        ),
      }),
    )
    .output(GetQueryResultsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
