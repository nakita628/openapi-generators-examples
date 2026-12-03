import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateSoftwareTokenRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceAssociateSoftwareTokenHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.AssociateSoftwareToken'",
      }),
    ),
    sValidator('json', AssociateSoftwareTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
