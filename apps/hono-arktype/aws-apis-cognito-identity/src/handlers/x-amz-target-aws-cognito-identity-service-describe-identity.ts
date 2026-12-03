import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeIdentityInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceDescribeIdentityHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity',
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
      'x-amz-target': "'AWSCognitoIdentityService.DescribeIdentity'",
    }),
  ),
  sValidator('json', DescribeIdentityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
