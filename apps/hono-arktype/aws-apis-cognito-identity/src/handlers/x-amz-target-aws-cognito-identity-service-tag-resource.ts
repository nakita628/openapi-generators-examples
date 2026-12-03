import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagResourceInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.TagResource',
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
      'x-amz-target': "'AWSCognitoIdentityService.TagResource'",
    }),
  ),
  sValidator('json', TagResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
