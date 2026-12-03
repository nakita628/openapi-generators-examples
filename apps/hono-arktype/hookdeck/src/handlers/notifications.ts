import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TopicsValueSchema } from '../components'

export const notificationsHandler = new Hono().put(
  '/notifications/webhooks',
  sValidator(
    'json',
    type({
      'enabled?': type('boolean').describe(
        'Enable or disable webhook notifications on the project',
      ),
      'topics?': type(TopicsValueSchema)
        .array()
        .describe('List of topics to send notifications for'),
      'source_id?': type('string').describe('The Hookdeck Source to send the webhook to'),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
