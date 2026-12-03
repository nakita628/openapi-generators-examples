import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConfirmDeviceRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceConfirmDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice',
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.ConfirmDevice'",
    }),
  ),
  sValidator('json', ConfirmDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
