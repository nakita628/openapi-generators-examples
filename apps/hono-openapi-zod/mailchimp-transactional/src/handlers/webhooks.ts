import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  WebhooksAddRequestSchema,
  WebhooksDeleteRequestSchema,
  WebhooksInfoRequestSchema,
  WebhooksListRequestSchema,
  WebhooksListResponseSchema,
  WebhooksUpdateRequestSchema,
  WebhookSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  WebhookNotFoundResponse,
} from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/list',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Get the list of all webhooks',
      description: 'Get the list of all webhooks defined for this account',
      operationId: 'webhooks/list',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhooksListResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', WebhooksListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/add',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Add a new webhook',
      description: 'Create a new webhook to receive event notifications',
      operationId: 'webhooks/add',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', WebhooksAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/info',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Get webhook information',
      description: 'Get the data about an existing webhook',
      operationId: 'webhooks/info',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': WebhookNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', WebhooksInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/update',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Update an existing webhook',
      description: 'Update the configuration of an existing webhook',
      operationId: 'webhooks/update',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': WebhookNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', WebhooksUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/delete',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Delete an existing webhook',
      description: 'Remove a webhook from the account',
      operationId: 'webhooks/delete',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': WebhookNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', WebhooksDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
