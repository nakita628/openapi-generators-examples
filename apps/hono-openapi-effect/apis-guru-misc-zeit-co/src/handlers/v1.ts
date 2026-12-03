import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { WebhookSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/integrations/webhooks',
    describeRoute({
      operationId: 'getWebhooks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(WebhookSchema).annotate({
                    description: 'An Array of webhooks for the given account',
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a list of existent webhooks',
      tags: ['webhooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/webhooks',
    describeRoute({
      operationId: 'createWebhook',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a new webhook',
      tags: ['webhooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'A name to assign to the webhook' }),
          url: Schema.String.annotate({
            description: 'The URL ZEIT will post to when events happen',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/webhooks/:id',
    describeRoute({
      operationId: 'deleteWebhooks',
      responses: { '204': { description: 'OK' } },
      summary: 'Remove a webhook by id',
      tags: ['webhooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
