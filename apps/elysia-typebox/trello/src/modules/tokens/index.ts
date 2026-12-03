import { Elysia, t } from 'elysia'
import {
  LimitsObjectSchema,
  MemberSchema,
  MemberPrefsSchema,
  TokenSchema,
  TokenPermissionSchema,
  TrelloIDSchema,
  WebhookSchema,
} from '../../components/schemas'
import { TokensModel } from './model'

export const tokens = new Elysia()
  .model({
    LimitsObject: LimitsObjectSchema,
    Member: MemberSchema,
    MemberPrefs: MemberPrefsSchema,
    Token: TokenSchema,
    TokenPermission: TokenPermissionSchema,
    TrelloID: TrelloIDSchema,
    Webhook: WebhookSchema,
  })
  .get('/tokens/:token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokensTokenParams,
    query: TokensModel.getTokensTokenQuery,
    response: { 200: 'Token' },
    detail: {
      tags: [],
      summary: 'Get a Token',
      description: 'Retrieve information about a token.',
      operationId: 'get-tokens-token',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/tokens/:token/member', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokensTokenMemberParams,
    query: TokensModel.getTokensTokenMemberQuery,
    response: { 200: 'Member' },
    detail: {
      tags: [],
      summary: "Get Token's Member",
      description: "Retrieve information about a token's owner by token.",
      operationId: 'get-tokens-token-member',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/tokens/:token/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokensTokenWebhooksParams,
    response: { 200: TokensModel.getTokensTokenWebhooksResponse200 },
    detail: {
      tags: [],
      summary: 'Get Webhooks for Token',
      description: 'Retrieve all webhooks created with a Token.',
      operationId: 'get-tokens-token-webhooks',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/tokens/:token/webhooks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.postTokensTokenWebhooksParams,
    query: TokensModel.postTokensTokenWebhooksQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: [],
      summary: 'Create Webhooks for Token',
      description: 'Create a new webhook for a Token.',
      operationId: 'post-tokens-token-webhooks',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/tokens/:token/webhooks/:idWebhook', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokensModel.getTokensTokenWebhooksIdwebhookParams,
    response: { 200: 'Webhook' },
    detail: {
      tags: [],
      summary: 'Get a Webhook belonging to a Token',
      description: 'Retrieve a webhook created with a Token.',
      operationId: 'get-tokens-token-webhooks-idwebhook',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/tokens/:token/webhooks/:idWebhook', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.tokenstokenwebhooks1Params,
    query: TokensModel.tokenstokenwebhooks1Query,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a Webhook created by Token',
      description: 'Update a Webhook created by Token',
      operationId: 'tokenstokenwebhooks-1',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/tokens/:token/webhooks/:idWebhook', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokensModel.deleteTokensTokenWebhooksIdwebhookParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a Webhook created by Token',
      description: 'Delete a webhook created with given token.',
      operationId: 'delete-tokens-token-webhooks-idwebhook',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/tokens/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokensModel.deleteTokenParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a Token',
      description: 'Delete a token.',
      operationId: 'delete-token',
      security: [{ OAuth2: [] }],
    },
  })
