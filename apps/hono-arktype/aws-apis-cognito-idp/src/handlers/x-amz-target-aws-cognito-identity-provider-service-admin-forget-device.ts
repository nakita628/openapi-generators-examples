import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AdminForgetDeviceRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminForgetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice',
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.AdminForgetDevice'",
    }),
  ),
  sValidator('json', AdminForgetDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
