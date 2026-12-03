import { Elysia, t } from 'elysia'
import { TokensWebhooksSchema } from '../../components/schemas'
import { TokensModel } from './model'

export const tokens = new Elysia()
  .model({ TokensWebhooks: TokensWebhooksSchema })
  .get('/tokens/:token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokensByTokenParams,
    query: TokensModel.getTokensByTokenQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['token'],
      summary: 'getTokensByToken()',
      operationId: 'getTokensByToken',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/tokens/:token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.deleteTokensByTokenParams,
    query: TokensModel.deleteTokensByTokenQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['token'],
      summary: 'deleteTokensByToken()',
      operationId: 'deleteTokensByToken',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/tokens/:token/member', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokensMemberByTokenParams,
    query: TokensModel.getTokensMemberByTokenQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['token'],
      summary: 'getTokensMemberByToken()',
      operationId: 'getTokensMemberByToken',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/tokens/:token/member/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokensMemberByTokenByFieldParams,
    query: TokensModel.getTokensMemberByTokenByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['token'],
      summary: 'getTokensMemberByTokenByField()',
      operationId: 'getTokensMemberByTokenByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/tokens/:token/webhooks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokensWebhooksByTokenParams,
    query: TokensModel.getTokensWebhooksByTokenQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['token'],
      summary: 'getTokensWebhooksByToken()',
      operationId: 'getTokensWebhooksByToken',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/tokens/:token/webhooks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TokensModel.updateTokensWebhooksByTokenParams,
    query: TokensModel.updateTokensWebhooksByTokenQuery,
    body: 'TokensWebhooks',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['token'],
      summary: 'updateTokensWebhooksByToken()',
      operationId: 'updateTokensWebhooksByToken',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/tokens/:token/webhooks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TokensModel.addTokensWebhooksByTokenParams,
    query: TokensModel.addTokensWebhooksByTokenQuery,
    body: 'TokensWebhooks',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['token'],
      summary: 'addTokensWebhooksByToken()',
      operationId: 'addTokensWebhooksByToken',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/tokens/:token/webhooks/:idWebhook', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokensWebhooksByTokenByIdWebhookParams,
    query: TokensModel.getTokensWebhooksByTokenByIdWebhookQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['token'],
      summary: 'getTokensWebhooksByTokenByIdWebhook()',
      operationId: 'getTokensWebhooksByTokenByIdWebhook',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/tokens/:token/webhooks/:idWebhook', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.deleteTokensWebhooksByTokenByIdWebhookParams,
    query: TokensModel.deleteTokensWebhooksByTokenByIdWebhookQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['token'],
      summary: 'deleteTokensWebhooksByTokenByIdWebhook()',
      operationId: 'deleteTokensWebhooksByTokenByIdWebhook',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/tokens/:token/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokensByTokenByFieldParams,
    query: TokensModel.getTokensByTokenByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['token'],
      summary: 'getTokensByTokenByField()',
      operationId: 'getTokensByTokenByField',
    },
  })
