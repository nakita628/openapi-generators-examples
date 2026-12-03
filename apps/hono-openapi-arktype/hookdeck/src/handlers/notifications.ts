import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
