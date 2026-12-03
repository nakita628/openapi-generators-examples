import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ToggleWebhookNotificationsSchema)),
          },
        },
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable or disable webhook notifications on the project',
            }),
          ),
          topics: Schema.optionalKey(
            Schema.Array(TopicsValueSchema).annotate({
              description: 'List of topics to send notifications for',
            }),
          ),
          source_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Hookdeck Source to send the webhook to' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['enabled', 'topics', 'source_id'].includes(key)),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
