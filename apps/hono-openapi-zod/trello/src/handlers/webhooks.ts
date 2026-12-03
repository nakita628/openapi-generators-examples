import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TrelloIDSchema, WebhookSchema } from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/',
    describeRoute({
      tags: [],
      summary: 'Create a Webhook',
      description: 'Create a new webhook.',
      operationId: 'post-webhooks',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        description: z.string().min(0).max(16384).exactOptional(),
        callbackURL: z.url(),
        idModel: TrelloIDSchema,
        active: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Webhook',
      description:
        "Get a webhook by ID. You must use the token query parameter and pass in the token the webhook was created under, or else you will encounter a 'webhook does not belong to token' error.",
      operationId: 'get-webhooks-id',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Webhook',
      description: 'Update a webhook by ID.',
      operationId: 'put-webhooks-id',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        description: z.string().min(0).max(16384).exactOptional(),
        callbackURL: z.url().exactOptional(),
        idModel: TrelloIDSchema.exactOptional(),
        active: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    describeRoute({
      tags: [],
      summary: 'Delete a Webhook',
      description: 'Delete a webhook by ID.',
      operationId: 'delete-webhooks-id',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a field on a Webhook',
      description: 'Get a field on a Webhook',
      operationId: 'webhooksidfield',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      z.object({
        id: TrelloIDSchema,
        field: z.enum([
          'active',
          'callbackURL',
          'description',
          'idModel',
          'consecutiveFailures',
          'firstConsecutiveFailDate',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
