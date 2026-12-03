import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateUserPoolClientRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateUserPoolClientHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateUserPoolClient'",
      }),
    ),
    sValidator('json', UpdateUserPoolClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
