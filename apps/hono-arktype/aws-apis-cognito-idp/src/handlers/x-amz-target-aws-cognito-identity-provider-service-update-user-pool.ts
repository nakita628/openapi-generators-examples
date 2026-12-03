import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateUserPoolRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateUserPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool',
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateUserPool'",
    }),
  ),
  sValidator('json', UpdateUserPoolRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
