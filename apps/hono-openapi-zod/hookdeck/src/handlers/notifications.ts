import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TopicsValueSchema, ToggleWebhookNotificationsSchema } from '../components'

export const notificationsHandler = new Hono().put(
  '/notifications/webhooks',
  describeRoute({
    operationId: 'toggleWebhookNotifications',
    summary: 'Toggle webhook notifications for the project',
    description: '',
    tags: ['Notifications'],
    responses: {
      '200': {
        description: 'Toggle operation status response',
        content: { 'application/json': { schema: resolver(ToggleWebhookNotificationsSchema) } },
      },
    },
  }),
  validator(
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
