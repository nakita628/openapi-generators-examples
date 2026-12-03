import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TopicsValueSchema } from '../components'

export const notificationsHandler = new Hono().put(
  '/notifications/webhooks',
  sValidator(
    'json',
    z.strictObject({
      enabled: z
        .boolean()
        .meta({ description: 'Enable or disable webhook notifications on the project' })
        .exactOptional(),
      topics: z
        .array(TopicsValueSchema)
        .meta({ description: 'List of topics to send notifications for' })
        .exactOptional(),
      source_id: z
        .string()
        .meta({ description: 'The Hookdeck Source to send the webhook to' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
