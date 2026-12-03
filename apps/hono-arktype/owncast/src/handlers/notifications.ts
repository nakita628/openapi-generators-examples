import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const notificationsHandler = new Hono().post(
  '/notifications/register',
  sValidator('query', type({ accessToken: 'string' })),
  sValidator(
    'json',
    type({
      'channel?': type('string').describe('Name of notification channel'),
      'destination?': type('string').describe('Target of the notification in the channel'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
