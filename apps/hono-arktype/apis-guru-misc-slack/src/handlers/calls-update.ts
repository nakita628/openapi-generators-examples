import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const callsUpdateHandler = new Hono().post(
  '/calls.update',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'desktop_app_join_url?': type('string').describe(
        'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
      ),
      id: type('string').describe('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
      'join_url?': type('string').describe('The URL required for a client to join the Call.'),
      'title?': type('string').describe('The name of the Call.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
