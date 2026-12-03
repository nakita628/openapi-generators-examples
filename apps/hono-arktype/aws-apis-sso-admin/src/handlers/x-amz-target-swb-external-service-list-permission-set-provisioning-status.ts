import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListPermissionSetProvisioningStatusRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceListPermissionSetProvisioningStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus',
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'SWBExternalService.ListPermissionSetProvisioningStatus'",
      }),
    ),
    sValidator('json', ListPermissionSetProvisioningStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
