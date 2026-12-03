import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SignUpRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceSignUpHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp',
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.SignUp'",
    }),
  ),
  sValidator('json', SignUpRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
