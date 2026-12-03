import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  WebhookSchema,
  SubscriptionsSchema,
  _400Response,
  _403Response,
  _404Response,
  _500Response,
} from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/:endpointId',
    describeRoute({
      summary: 'Get webhook',
      description: 'Retrieve a specific webhook.\n\nOAuth Scope: `webhooks:read`.\n',
      operationId: 'getWebhook',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:endpointId',
    describeRoute({
      summary: 'Delete webhook',
      description: 'Delete a specific webhook.\n\nOAuth Scope: `webhooks`.\n',
      operationId: 'deleteWebhook',
      tags: ['Webhooks'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:endpointId',
    describeRoute({
      summary: 'Update webhook',
      description: 'Update a specific webhook.\n\nOAuth Scope: `webhooks`.\n',
      operationId: 'updateWebhook',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptions: Schema.optionalKey(SubscriptionsSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/test',
    describeRoute({
      summary: 'Test a webhook',
      description:
        'Test a specific webhook by sending out a test event to the endpoint URL.\nThis endpoint queues the event which is sent out asynchronously.\n\nIf your webhook is configured correctly, within a few seconds your webhook endpoint should receive an event with type of "test".\n\nOAuth Scope: `webhooks`.\n',
      operationId: 'testWebhook',
      tags: ['Webhooks'],
      responses: {
        '202': { description: 'Successfully queued test event.' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/rotate',
    describeRoute({
      summary: 'Rotate webhook secret',
      description:
        'Rotate and generate a new secret for a specific webhook.\n\nThis secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL.\nLearn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).\n\nOAuth Scope: `webhooks`.\n',
      operationId: 'rotateWebhookSecret',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
