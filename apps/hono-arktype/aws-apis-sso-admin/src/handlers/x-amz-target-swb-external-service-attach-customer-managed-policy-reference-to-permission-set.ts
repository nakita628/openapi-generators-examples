import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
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
        'x-amz-target': "'SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet'",
      }),
    ),
    sValidator('json', AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
