import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationExecutionFilterListSchema,
  AssociationIdSchema,
  DescribeAssociationExecutionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAssociationExecutionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAssociationExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AssociationId: type(AssociationIdSchema).and(
          type('unknown').describe(
            'The association ID for which you want to view execution history details.',
          ),
        ),
        'Filters?': type(AssociationExecutionFilterListSchema).and(
          type('unknown').describe(
            '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
          ),
        ),
      }),
    )
    .output(DescribeAssociationExecutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
