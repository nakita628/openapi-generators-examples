import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TopicsValueSchema } from '../components'

export const notificationsHandler = new Hono().put(
  '/notifications/webhooks',
  tbValidator(
    'json',
    Type.Object(
      {
        enabled: Type.Optional(
          Type.Boolean({ description: 'Enable or disable webhook notifications on the project' }),
        ),
        topics: Type.Optional(
          Type.Array(TopicsValueSchema, {
            description: 'List of topics to send notifications for',
          }),
        ),
        source_id: Type.Optional(
          Type.String({ description: 'The Hookdeck Source to send the webhook to' }),
        ),
      },
      { additionalProperties: false },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
