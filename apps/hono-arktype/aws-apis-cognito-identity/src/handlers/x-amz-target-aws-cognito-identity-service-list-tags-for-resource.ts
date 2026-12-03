import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTagsForResourceInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource',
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
      'x-amz-target': "'AWSCognitoIdentityService.ListTagsForResource'",
    }),
  ),
  sValidator('json', ListTagsForResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
