import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ProvisionPermissionSetRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceProvisionPermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.ProvisionPermissionSet',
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
      'x-amz-target': "'SWBExternalService.ProvisionPermissionSet'",
    }),
  ),
  sValidator('json', ProvisionPermissionSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
