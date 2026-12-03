import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RespondToAuthChallengeRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceRespondToAuthChallengeHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.RespondToAuthChallenge'",
      }),
    ),
    sValidator('json', RespondToAuthChallengeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
