import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ token: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(TokenFieldsSchema, 'all'),
        webhooks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    validator('param', v.object({ token: v.string() })),
    validator('query', v.object({ fields: v.optional(MemberFieldsSchema, 'all') })),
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
          content: { 'application/json': { schema: resolver(v.array(WebhookSchema)) } },
        },
      },
    }),
    validator('param', v.object({ token: v.string() })),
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
    validator('param', v.object({ token: v.string() })),
    validator(
      'query',
      v.object({
        description: v.optional(v.string()),
        callbackURL: v.pipe(v.string(), v.url()),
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
    validator('param', v.object({ token: v.string(), idWebhook: TrelloIDSchema })),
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
    validator('param', v.object({ token: v.string(), idWebhook: TrelloIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          description: v.string(),
          callbackURL: v.pipe(v.string(), v.url()),
          idModel: TrelloIDSchema,
        }),
      ),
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
    validator('param', v.object({ token: v.string(), idWebhook: TrelloIDSchema })),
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
    validator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
