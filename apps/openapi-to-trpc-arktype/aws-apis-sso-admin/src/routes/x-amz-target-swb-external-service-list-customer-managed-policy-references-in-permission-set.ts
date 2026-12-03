import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InstanceArnSchema,
  ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema,
  PermissionSetArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetRouter =
  t.router({
    postXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSet: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          InstanceArn: type(InstanceArnSchema).and(
            type('unknown').describe(
              'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
            ),
          ),
          PermissionSetArn: type(PermissionSetArnSchema).and(
            type('unknown').describe('The ARN of the <code>PermissionSet</code>. '),
          ),
        }),
      )
      .output(ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
