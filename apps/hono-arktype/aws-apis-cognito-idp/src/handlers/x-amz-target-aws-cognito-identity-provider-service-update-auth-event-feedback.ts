import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateAuthEventFeedbackRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateAuthEventFeedbackHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateAuthEventFeedback'",
      }),
    ),
    sValidator('json', UpdateAuthEventFeedbackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
