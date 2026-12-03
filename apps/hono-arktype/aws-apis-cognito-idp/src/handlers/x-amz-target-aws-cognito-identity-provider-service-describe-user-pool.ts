import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeUserPoolRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeUserPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool',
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeUserPool'",
    }),
  ),
  sValidator('json', DescribeUserPoolRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
