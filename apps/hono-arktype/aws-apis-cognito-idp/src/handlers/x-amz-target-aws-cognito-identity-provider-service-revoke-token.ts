import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RevokeTokenRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceRevokeTokenHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken',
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.RevokeToken'",
    }),
  ),
  sValidator('json', RevokeTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
