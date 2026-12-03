import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UntagResourceInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.UntagResource',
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
      'x-amz-target': "'AWSCognitoIdentityService.UntagResource'",
    }),
  ),
  sValidator('json', UntagResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
