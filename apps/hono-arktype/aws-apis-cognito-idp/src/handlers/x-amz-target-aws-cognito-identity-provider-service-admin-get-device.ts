import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AdminGetDeviceRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminGetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice',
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.AdminGetDevice'",
    }),
  ),
  sValidator('json', AdminGetDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
