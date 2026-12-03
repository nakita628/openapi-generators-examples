import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AttachManagedPolicyToPermissionSetRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceAttachManagedPolicyToPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet',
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
        'x-amz-target': "'SWBExternalService.AttachManagedPolicyToPermissionSet'",
      }),
    ),
    sValidator('json', AttachManagedPolicyToPermissionSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
