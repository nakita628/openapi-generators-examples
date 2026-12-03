import { Elysia, t } from 'elysia'
import {
  ConnectSessionSchema,
  ConnectSessionInputSchema,
  ConnectSessionReconnectInputSchema,
  EndUserSchema,
  StdErrorSchema,
  TagsSchema,
} from '../../components/schemas'
import { ConnectModel } from './model'

export const connect = new Elysia()
  .model({
    ConnectSession: ConnectSessionSchema,
    ConnectSessionInput: ConnectSessionInputSchema,
    ConnectSessionReconnectInput: ConnectSessionReconnectInputSchema,
    EndUser: EndUserSchema,
    StdError: StdErrorSchema,
    Tags: TagsSchema,
  })
  .post('/connect/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectSessionInput',
    response: {
      201: ConnectModel.postConnectSessionsResponse201,
      400: 'StdError',
      401: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Create connect session',
      description: 'Create a new connect session',
      operationId: 'postConnectSessions',
    },
  })
  .post('/connect/sessions/reconnect', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectSessionReconnectInput',
    response: {
      201: ConnectModel.postConnectSessionsReconnectResponse201,
      400: 'StdError',
      401: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Reconnect with connect session',
      description:
        "Create a new connect session to reconnect to a specific integration. The token is used like a standard connect session.\nOnly connections created with a connect session are compatible with this endpoint.\nUse this method when a user needs to input new credentials or to manually refresh token.\nThe connection keeps its connection ID. When the user authorizes, the connection's tags are replaced by the ones built from `tags` and `end_user`. If that leaves no tags, for example when neither is passed or `tags` is `{}`, the connection keeps its existing tags.\n",
      operationId: 'postConnectSessionsReconnect',
    },
  })
  .get('/connect/session', () => { throw new Error('Not implemented') }, {
    response: {
      200: ConnectModel.getConnectSessionResponse200,
      400: 'StdError',
      401: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Get connect session',
      description: 'Retrieve a connect session',
      operationId: 'getConnectSession',
    },
  })
  .delete('/connect/session', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: 'StdError', 401: 'StdError', 404: 'StdError' },
    detail: {
      tags: [],
      summary: 'Delete connect session',
      description: 'Delete a connect session',
      operationId: 'deleteConnectSession',
    },
  })
