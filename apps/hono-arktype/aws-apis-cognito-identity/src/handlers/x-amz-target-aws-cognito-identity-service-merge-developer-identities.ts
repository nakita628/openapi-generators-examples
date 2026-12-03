import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MergeDeveloperIdentitiesInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceMergeDeveloperIdentitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities',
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
      'x-amz-target': "'AWSCognitoIdentityService.MergeDeveloperIdentities'",
    }),
  ),
  sValidator('json', MergeDeveloperIdentitiesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
