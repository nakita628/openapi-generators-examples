import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { TokensWebhooksSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    describeRoute({
      operationId: 'getTokensByToken',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getTokensByToken()',
      tags: ['token'],
    }),
    validator('param', z.object({ token: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        webhooks: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token',
    describeRoute({
      operationId: 'deleteTokensByToken',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteTokensByToken()',
      tags: ['token'],
    }),
    validator('param', z.object({ token: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    describeRoute({
      operationId: 'getTokensMemberByToken',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getTokensMemberByToken()',
      tags: ['token'],
    }),
    validator('param', z.object({ token: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member/:field',
    describeRoute({
      operationId: 'getTokensMemberByTokenByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getTokensMemberByTokenByField()',
      tags: ['token'],
    }),
    validator('param', z.object({ token: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks',
    describeRoute({
      operationId: 'getTokensWebhooksByToken',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getTokensWebhooksByToken()',
      tags: ['token'],
    }),
    validator('param', z.object({ token: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks',
    describeRoute({
      operationId: 'updateTokensWebhooksByToken',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateTokensWebhooksByToken()',
      tags: ['token'],
    }),
    validator('param', z.object({ token: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    validator('json', TokensWebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/:token/webhooks',
    describeRoute({
      operationId: 'addTokensWebhooksByToken',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addTokensWebhooksByToken()',
      tags: ['token'],
    }),
    validator('param', z.object({ token: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    validator('json', TokensWebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    describeRoute({
      operationId: 'getTokensWebhooksByTokenByIdWebhook',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getTokensWebhooksByTokenByIdWebhook()',
      tags: ['token'],
    }),
    validator('param', z.object({ token: z.string(), idWebhook: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    describeRoute({
      operationId: 'deleteTokensWebhooksByTokenByIdWebhook',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteTokensWebhooksByTokenByIdWebhook()',
      tags: ['token'],
    }),
    validator('param', z.object({ token: z.string(), idWebhook: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/:field',
    describeRoute({
      operationId: 'getTokensByTokenByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getTokensByTokenByField()',
      tags: ['token'],
    }),
    validator('param', z.object({ token: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
