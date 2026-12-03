import { Elysia, t } from 'elysia'
import { RightsSchema } from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({ Rights: RightsSchema })
  .post('/oauth/access_token', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.postOauthAccessTokenQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'oauth'], operationId: 'postOauthAccessToken' },
  })
  .post('/oauth/access_token_query', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.postOauthAccess_token_queryQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'oauth'], operationId: 'postOauthAccess_token_query' },
  })
  .get('/oauth/authorize', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OauthModel.getOauthAuthorizeQuery,
    headers: OauthModel.getOauthAuthorizeHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'oauth'], operationId: 'getOauthAuthorize' },
  })
  .post('/oauth/authorize', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OauthModel.postOauthAuthorizeQuery,
    headers: OauthModel.postOauthAuthorizeHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'oauth'], operationId: 'postOauthAuthorize' },
  })
  .post('/oauth/request_token', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.postOauthRequestTokenQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'oauth'], operationId: 'postOauthRequestToken' },
  })
  .post('/oauth/request_token_query', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.postOauthRequest_token_queryQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'oauth'], operationId: 'postOauthRequest_token_query' },
  })
  .get('/oauth/rights', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Rights' },
    detail: { tags: ['all', 'oauth'], operationId: 'getOauthRights' },
  })
