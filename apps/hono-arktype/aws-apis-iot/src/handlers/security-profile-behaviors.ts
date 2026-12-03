import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BehaviorSchema } from '../components'

export const securityProfileBehaviorsHandler = new Hono().post(
  '/security-profile-behaviors/validate',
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
    }),
  ),
  sValidator(
    'json',
    type({
      behaviors: type(type(BehaviorSchema).array())
        .and(type('unknown[] <= 100'))
        .describe(
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
