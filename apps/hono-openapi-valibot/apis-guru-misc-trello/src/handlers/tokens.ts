import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ token: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'all'),
        webhooks: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ token: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ token: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ token: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ token: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ token: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ token: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ token: v.string(), idWebhook: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ token: v.string(), idWebhook: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ token: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
