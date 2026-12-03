import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TopicsValueSchema } from '../components'

export const notificationsHandler = new Hono().put(
  '/notifications/webhooks',
  sValidator(
    'json',
    v.partial(
      v.strictObject({
        enabled: v.pipe(
          v.boolean(),
          v.description('Enable or disable webhook notifications on the project'),
        ),
        topics: v.pipe(
          v.array(TopicsValueSchema),
          v.description('List of topics to send notifications for'),
        ),
        source_id: v.pipe(v.string(), v.description('The Hookdeck Source to send the webhook to')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
