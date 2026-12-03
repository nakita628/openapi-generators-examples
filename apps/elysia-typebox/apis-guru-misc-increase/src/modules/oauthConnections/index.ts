import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OauthConnectionSchema,
  OauthConnectionListSchema,
} from '../../components/schemas'
import { OauthConnectionsModel } from './model'

export const oauthConnections = new Elysia()
  .model({
    Error: ErrorSchema,
    OauthConnection: OauthConnectionSchema,
    OauthConnectionList: OauthConnectionListSchema,
  })
  .get('/oauth_connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthConnectionsModel.list_oauth_connectionsQuery,
    response: { 200: 'OauthConnectionList', default: 'Error' },
    detail: { tags: [], summary: 'List OAuth Connections', operationId: 'list_oauth_connections' },
  })
  .get('/oauth_connections/:oauth_connection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OauthConnectionsModel.retrieve_an_oauth_connectionParams,
    response: { 200: 'OauthConnection', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve an OAuth Connection',
      operationId: 'retrieve_an_oauth_connection',
    },
  })
