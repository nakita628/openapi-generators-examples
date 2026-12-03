import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutInlinePolicyToPermissionSetRequestSchema } from '../components'

export const xAmzTargetSwbExternalServicePutInlinePolicyToPermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet',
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
      'x-amz-target': "'SWBExternalService.PutInlinePolicyToPermissionSet'",
    }),
  ),
  sValidator('json', PutInlinePolicyToPermissionSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
