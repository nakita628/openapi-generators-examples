import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
