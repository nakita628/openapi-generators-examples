import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AdminUpdateDeviceStatusRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminUpdateDeviceStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus'",
      }),
    ),
    sValidator('json', AdminUpdateDeviceStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
