import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseResourceIdSchema,
  ComplianceTypesSchema,
  DescribeComplianceByResourceResponseSchema,
  StringWithCharLimit256Schema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeComplianceByResourceRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeComplianceByResource: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'ResourceType?': type(StringWithCharLimit256Schema).and(
          type('unknown').describe(
            'The types of Amazon Web Services resources for which you want compliance information (for example, <code>AWS::EC2::Instance</code>). For this action, you can specify that the resource type is an Amazon Web Services account by specifying <code>AWS::::Account</code>.',
          ),
        ),
        'ResourceId?': type(BaseResourceIdSchema).and(
          type('unknown').describe(
            'The ID of the Amazon Web Services resource for which you want compliance information. You can specify only one resource ID. If you specify a resource ID, you must also specify a type for <code>ResourceType</code>.',
          ),
        ),
        'ComplianceTypes?': type(ComplianceTypesSchema).and(
          type('unknown').describe('Filters the results by compliance.'),
        ),
      }),
    )
    .output(DescribeComplianceByResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
