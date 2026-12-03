import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LookupDeveloperIdentityInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceLookupDeveloperIdentityHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity',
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
      'x-amz-target': "'AWSCognitoIdentityService.LookupDeveloperIdentity'",
    }),
  ),
  sValidator('json', LookupDeveloperIdentityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
