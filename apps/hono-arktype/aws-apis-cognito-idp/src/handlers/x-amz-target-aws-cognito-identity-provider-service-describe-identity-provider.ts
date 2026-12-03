import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeIdentityProviderRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeIdentityProviderHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeIdentityProvider'",
      }),
    ),
    sValidator('json', DescribeIdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
