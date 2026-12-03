import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InstanceArnSchema,
  ListAccountsForProvisionedPermissionSetResponseSchema,
  PermissionSetArnSchema,
  ProvisioningStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSet: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InstanceArn: type(InstanceArnSchema).and(
          type('unknown').describe(
            'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
        PermissionSetArn: type(PermissionSetArnSchema).and(
          type('unknown').describe(
            'The ARN of the <a>PermissionSet</a> from which the associated AWS accounts will be listed.',
          ),
        ),
        'ProvisioningStatus?': type(ProvisioningStatusSchema).and(
          type('unknown').describe('The permission set provisioning status for an AWS account.'),
        ),
      }),
    )
    .output(ListAccountsForProvisionedPermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
