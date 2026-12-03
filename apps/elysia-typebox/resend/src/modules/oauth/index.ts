import { Elysia } from 'elysia'
import {
  ListOAuthGrantsResponseSchema,
  OAuthGrantSchema,
  RevokeOAuthGrantResponseSchema,
} from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({
    ListOAuthGrantsResponse: ListOAuthGrantsResponseSchema,
    OAuthGrant: OAuthGrantSchema,
    RevokeOAuthGrantResponse: RevokeOAuthGrantResponseSchema,
  })
  .get('/oauth/grants', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.oauthListGrantsQuery,
    response: { 200: 'ListOAuthGrantsResponse' },
    detail: {
      tags: ['OAuth'],
      summary: 'Retrieve a list of OAuth grants',
      operationId: 'oauth/list-grants',
    },
  })
  .delete('/oauth/grants/:oauth_grant_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OauthModel.oauthRevokeGrantParams,
    response: { 200: 'RevokeOAuthGrantResponse' },
    detail: {
      tags: ['OAuth'],
      summary: 'Revoke an OAuth grant',
      operationId: 'oauth/revoke-grant',
    },
  })
