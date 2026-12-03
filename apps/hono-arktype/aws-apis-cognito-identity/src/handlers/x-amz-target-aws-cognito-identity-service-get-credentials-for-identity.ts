import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCredentialsForIdentityInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceGetCredentialsForIdentityHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity',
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
      'x-amz-target': "'AWSCognitoIdentityService.GetCredentialsForIdentity'",
    }),
  ),
  sValidator('json', GetCredentialsForIdentityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
