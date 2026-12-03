import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeResourceServerRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeResourceServerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeResourceServer'",
      }),
    ),
    sValidator('json', DescribeResourceServerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
