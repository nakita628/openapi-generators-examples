import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  SenderSchema,
  ServerErrorSchema,
  StatsWindowSchema,
  UsersInfoRequestSchema,
  UsersInfoResponseSchema,
  UsersPing2RequestSchema,
  UsersPing2ResponseSchema,
  UsersPingRequestSchema,
  UsersPingResponseSchema,
  UsersSendersRequestSchema,
  UsersSendersResponseSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    Sender: SenderSchema,
    ServerError: ServerErrorSchema,
    StatsWindow: StatsWindowSchema,
    UsersInfoRequest: UsersInfoRequestSchema,
    UsersInfoResponse: UsersInfoResponseSchema,
    UsersPing2Request: UsersPing2RequestSchema,
    UsersPing2Response: UsersPing2ResponseSchema,
    UsersPingRequest: UsersPingRequestSchema,
    UsersPingResponse: UsersPingResponseSchema,
    UsersSendersRequest: UsersSendersRequestSchema,
    UsersSendersResponse: UsersSendersResponseSchema,
  })
  .post('/users/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsersInfoRequest',
    response: { 200: 'UsersInfoResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Users'],
      summary: 'Return the information about the API-connected user',
      description:
        'Returns user account information including username, reputation, quota, and historical sending stats',
      operationId: 'users/info',
    },
  })
  .post('/users/ping', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsersPingRequest',
    response: { 200: 'UsersPingResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Users'],
      summary: 'Validate an API key and respond to a ping',
      description: "Returns 'PONG!'.",
      operationId: 'users/ping',
    },
  })
  .post('/users/ping2', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsersPing2Request',
    response: { 200: 'UsersPing2Response', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Users'],
      summary: 'Validate an API key and respond to a ping (strict JSON parser version)',
      description: 'Validate an API key and respond to a ping (strict JSON parser version)',
      operationId: 'users/ping2',
    },
  })
  .post('/users/senders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsersSendersRequest',
    response: { 200: 'UsersSendersResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Users'],
      summary: 'Return the senders that have tried to use this account',
      description:
        'Returns an array of sender data for each sending address used by the account, both verified and unverified',
      operationId: 'users/senders',
    },
  })
