import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TopicsValueSchema } from '../components'

export const notificationsHandler = new Hono().put(
  '/notifications/webhooks',
  sValidator(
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
