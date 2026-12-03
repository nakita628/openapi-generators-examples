import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet'",
      }),
    ),
    sValidator('json', DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
