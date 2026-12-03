import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutPermissionsBoundaryToPermissionSetRequestSchema } from '../components'

export const xAmzTargetSwbExternalServicePutPermissionsBoundaryToPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet',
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
        'x-amz-target': "'SWBExternalService.PutPermissionsBoundaryToPermissionSet'",
      }),
    ),
    sValidator('json', PutPermissionsBoundaryToPermissionSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
