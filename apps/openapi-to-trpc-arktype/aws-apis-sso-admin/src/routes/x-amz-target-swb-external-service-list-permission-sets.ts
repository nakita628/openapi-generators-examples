import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceArnSchema, ListPermissionSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListPermissionSetsRouter = t.router({
  postXAmzTargetSWBExternalServiceListPermissionSets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InstanceArn: type(InstanceArnSchema).and(
          type('unknown').describe(
            'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      }),
    )
    .output(ListPermissionSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
