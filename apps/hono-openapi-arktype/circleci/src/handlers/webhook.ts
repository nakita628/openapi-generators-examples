import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  WebhookSchema,
  WebhookListSchema,
  CreateWebhookRequestSchema,
  UpdateWebhookRequestSchema,
  WebhookDeletedSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
} from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook',
    describeRoute({
      operationId: 'getWebhooks',
      summary: 'List webhooks',
      description: 'Get a list of outbound webhooks that match the given scope-type and scope-id.',
      tags: ['Webhook'],
      responses: {
        '200': {
          description: 'A list of webhooks.',
          content: { 'application/json': { schema: resolver(WebhookListSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'scope-id': 'string.uuid',
        'scope-type': "'project'",
        'is-enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook',
    describeRoute({
      operationId: 'createWebhook',
      summary: 'Create an outbound webhook',
      description: 'Creates an outbound webhook for the given scope.',
      tags: ['Webhook'],
      responses: {
        '201': {
          description: 'A webhook.',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/:webhook_id',
    describeRoute({
      operationId: 'getWebhookById',
      summary: 'Get a webhook',
      description: 'Get an outbound webhook by id.',
      tags: ['Webhook'],
      responses: {
        '200': {
          description: 'A webhook.',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhook/:webhook_id',
    describeRoute({
      operationId: 'updateWebhook',
      summary: 'Update an outbound webhook',
      description: 'Updates an existing outbound webhook by its unique ID.',
      tags: ['Webhook'],
      responses: {
        '200': {
          description: 'A webhook.',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid' })),
    validator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook/:webhook_id',
    describeRoute({
      operationId: 'deleteWebhook',
      summary: 'Delete an outbound webhook',
      description: 'Deletes an existing outbound webhook by its unique ID.',
      tags: ['Webhook'],
      responses: {
        '200': {
          description: 'A confirmation message.',
          content: { 'application/json': { schema: resolver(WebhookDeletedSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
