import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationExecutionIdSchema,
  AssociationExecutionTargetsFilterListSchema,
  AssociationIdSchema,
  DescribeAssociationExecutionTargetsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAssociationExecutionTargetsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAssociationExecutionTargets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AssociationId: type(AssociationIdSchema).and(
          type('unknown').describe(
            'The association ID that includes the execution for which you want to view details.',
          ),
        ),
        ExecutionId: type(AssociationExecutionIdSchema).and(
          type('unknown').describe('The execution ID for which you want to view details.'),
        ),
        'Filters?': type(AssociationExecutionTargetsFilterListSchema).and(
          type('unknown').describe(
            '<p>Filters for the request. You can specify the following filters and values.</p> <p>Status (EQUAL)</p> <p>ResourceId (EQUAL)</p> <p>ResourceType (EQUAL)</p>',
          ),
        ),
      }),
    )
    .output(DescribeAssociationExecutionTargetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
