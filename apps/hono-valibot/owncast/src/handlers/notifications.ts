import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const notificationsHandler = new Hono().post(
  '/notifications/register',
  sValidator('query', v.object({ accessToken: v.string() })),
  sValidator(
    'json',
    v.partial(
      v.object({
        channel: v.pipe(v.string(), v.description('Name of notification channel')),
        destination: v.pipe(v.string(), v.description('Target of the notification in the channel')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
