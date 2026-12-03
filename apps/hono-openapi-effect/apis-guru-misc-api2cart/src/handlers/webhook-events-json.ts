import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const webhookEventsJsonHandler = new Hono().get(
  '/webhook.events.json',
  describeRoute({
    description: 'List all Webhooks that are available on this store.',
    operationId: 'WebhookEvents',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      events: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            action: Schema.optionalKey(Schema.String),
                            entity: Schema.optionalKey(Schema.String),
                            webhook_name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    }),
                  ),
                  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  return_message: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['webhook'],
  }),
  (c) => { throw new Error('Not implemented') },
)
