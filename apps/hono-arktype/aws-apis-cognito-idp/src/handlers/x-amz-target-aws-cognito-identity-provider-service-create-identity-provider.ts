import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateIdentityProviderRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceCreateIdentityProviderHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.CreateIdentityProvider'",
      }),
    ),
    sValidator('json', CreateIdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
