import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListContributorInsightsOutputSchema, TableNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListContributorInsightsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListContributorInsights: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'TableName?': type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
      }),
    )
    .output(ListContributorInsightsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
