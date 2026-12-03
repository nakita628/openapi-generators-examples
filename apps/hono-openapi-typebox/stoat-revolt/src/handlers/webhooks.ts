import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ webhook_id: IdSchema, token: Type.String(), message_id: IdSchema }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MessageSchema)) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ webhook_id: IdSchema, token: Type.String(), message_id: IdSchema }),
      ),
    ),
    validator('json', toStandardSchemaV1(DataEditMessageSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhook_id: IdSchema, token: Type.String() })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MessageSchema)) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhook_id: IdSchema, token: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DataMessageSendSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhook_id: IdSchema, token: Type.String() })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhook_id: IdSchema, token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(DataEditWebhookSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseWebhookSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: IdSchema }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: IdSchema }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: IdSchema }))),
    validator('json', toStandardSchemaV1(DataEditWebhookSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhook_id: IdSchema, token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
