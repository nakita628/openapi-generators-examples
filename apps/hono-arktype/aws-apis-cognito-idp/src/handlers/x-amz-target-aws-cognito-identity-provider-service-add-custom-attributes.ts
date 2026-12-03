import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddCustomAttributesRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceAddCustomAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.AddCustomAttributes'",
      }),
    ),
    sValidator('json', AddCustomAttributesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
