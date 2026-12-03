import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  IdSchema,
  MessageSchema,
  DataMessageSendSchema,
  DataEditMessageSchema,
  WebhookSchema,
  DataEditWebhookSchema,
  ResponseWebhookSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .delete(
    '/webhooks/:webhook_id/:token/:message_id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Deletes a webhook message',
      description: 'Deletes a message sent by a webhook',
      operationId: 'webhook_delete_message_webhook_delete_message',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: IdSchema, token: Schema.String, message_id: IdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token/:message_id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Edits a webhook message',
      description: 'Edits a message sent by a webhook',
      operationId: 'webhook_edit_message_webhook_edit_message',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: IdSchema, token: Schema.String, message_id: IdSchema }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataEditMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/:token',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Gets a webhook',
      description: 'Gets a webhook with a token',
      operationId: 'webhook_fetch_token_webhook_fetch_token',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Executes a webhook',
      description: 'Executes a webhook and sends a message',
      operationId: 'webhook_execute_webhook_execute',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataMessageSendSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id/:token',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Deletes a webhook',
      description: 'Deletes a webhook with a token',
      operationId: 'webhook_delete_token_webhook_delete_token',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Edits a webhook',
      description: 'Edits a webhook with a token',
      operationId: 'webhook_edit_token_webhook_edit_token',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(DataEditWebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Gets a webhook',
      description: 'Gets a webhook',
      operationId: 'webhook_fetch_webhook_fetch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseWebhookSchema)),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Deletes a webhook',
      description: 'Deletes a webhook',
      operationId: 'webhook_delete_webhook_delete',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Edits a webhook',
      description: 'Edits a webhook',
      operationId: 'webhook_edit_webhook_edit',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema }))),
    validator('json', Schema.toStandardSchemaV1(DataEditWebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token/github',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Executes a webhook specific to github',
      description:
        'Executes a webhook specific to github and sends a message containing the relevant info about the event',
      operationId: 'webhook_execute_github_webhook_execute_github',
      responses: {
        '200': { description: '' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
