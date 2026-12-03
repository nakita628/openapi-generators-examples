import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TrelloIDSchema,
  MemberFieldsSchema,
  MemberSchema,
  TokenFieldsSchema,
  TokenSchema,
  WebhookSchema,
} from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    describeRoute({
      tags: [],
      summary: 'Get a Token',
      description: 'Retrieve information about a token.',
      operationId: 'get-tokens-token',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TokenSchema) } },
        },
      },
    }),
    validator('param', z.object({ token: z.string() })),
    validator(
      'query',
      z.object({
        fields: TokenFieldsSchema.default('all').exactOptional(),
        webhooks: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    describeRoute({
      tags: [],
      summary: "Get Token's Member",
      description: "Retrieve information about a token's owner by token.",
      operationId: 'get-tokens-token-member',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(MemberSchema) } },
        },
      },
    }),
    validator('param', z.object({ token: z.string() })),
    validator('query', z.object({ fields: MemberFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks',
    describeRoute({
      tags: [],
      summary: 'Get Webhooks for Token',
      description: 'Retrieve all webhooks created with a Token.',
      operationId: 'get-tokens-token-webhooks',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(WebhookSchema)) } },
        },
      },
    }),
    validator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/:token/webhooks',
    describeRoute({
      tags: [],
      summary: 'Create Webhooks for Token',
      description: 'Create a new webhook for a Token.',
      operationId: 'post-tokens-token-webhooks',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
      },
    }),
    validator('param', z.object({ token: z.string() })),
    validator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        callbackURL: z.url(),
        idModel: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    describeRoute({
      tags: [],
      summary: 'Get a Webhook belonging to a Token',
      description: 'Retrieve a webhook created with a Token.',
      operationId: 'get-tokens-token-webhooks-idwebhook',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
      },
    }),
    validator('param', z.object({ token: z.string(), idWebhook: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks/:idWebhook',
    describeRoute({
      tags: [],
      summary: 'Update a Webhook created by Token',
      description: 'Update a Webhook created by Token',
      operationId: 'tokenstokenwebhooks-1',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ token: z.string(), idWebhook: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        callbackURL: z.url().exactOptional(),
        idModel: TrelloIDSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    describeRoute({
      tags: [],
      summary: 'Delete a Webhook created by Token',
      description: 'Delete a webhook created with given token.',
      operationId: 'delete-tokens-token-webhooks-idwebhook',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ token: z.string(), idWebhook: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/',
    describeRoute({
      tags: [],
      summary: 'Delete a Token',
      description: 'Delete a token.',
      operationId: 'delete-token',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
