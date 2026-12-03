import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ForgetDeviceRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceForgetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice',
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.ForgetDevice'",
    }),
  ),
  sValidator('json', ForgetDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
