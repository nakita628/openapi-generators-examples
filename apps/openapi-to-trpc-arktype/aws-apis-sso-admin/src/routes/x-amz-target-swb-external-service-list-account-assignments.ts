import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InstanceArnSchema,
  ListAccountAssignmentsResponseSchema,
  PermissionSetArnSchema,
  TargetIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListAccountAssignmentsRouter = t.router({
  postXAmzTargetSWBExternalServiceListAccountAssignments: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InstanceArn: type(InstanceArnSchema).and(
          type('unknown').describe(
            'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
        AccountId: type(TargetIdSchema).and(
          type('unknown').describe(
            'The identifier of the AWS account from which to list the assignments.',
          ),
        ),
        PermissionSetArn: type(PermissionSetArnSchema).and(
          type('unknown').describe('The ARN of the permission set from which to list assignments.'),
        ),
      }),
    )
    .output(ListAccountAssignmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
