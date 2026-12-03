import { Elysia, t } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia()
  .get('/users/v2/devices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersV2DevicesQuery,
    headers: UsersModel.getUsersV2DevicesHeaders,
    response: {
      200: UsersModel.getUsersV2DevicesResponse200,
      400: UsersModel.getUsersV2DevicesResponse400,
      401: UsersModel.getUsersV2DevicesResponse401,
      403: UsersModel.getUsersV2DevicesResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Gets all devices claimed by a project',
      description: 'Gets all devices claimed by a project.',
      operationId: 'getUsersV2Devices',
      security: [{ Bearer: [] }],
    },
  })
  .get('/users/v2/health', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.getUsersV2HealthResponse200, 500: t.Void() },
    detail: { tags: ['Users'], summary: 'Gets service health', operationId: 'getUsersV2Health' },
  })
  .post('/users/v2/login', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.postUsersV2LoginHeaders,
    body: UsersModel.postUsersV2LoginBody,
    response: {
      200: UsersModel.postUsersV2LoginResponse200,
      400: UsersModel.postUsersV2LoginResponse400,
      401: UsersModel.postUsersV2LoginResponse401,
      403: UsersModel.postUsersV2LoginResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Gets a user access token',
      description:
        'Authenticates a user with an email and a password and gets a user access token upon the successful authentication.\nThe user email must be registered with a valid [HERE Account](https://account.here.com).\nOptionally user can provide requested realm ID.\n',
      operationId: 'postUsersV2Login',
    },
  })
  .post('/users/v2/refresh', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.postUsersV2RefreshHeaders,
    body: UsersModel.postUsersV2RefreshBody,
    response: {
      200: UsersModel.postUsersV2RefreshResponse200,
      400: UsersModel.postUsersV2RefreshResponse400,
      401: UsersModel.postUsersV2RefreshResponse401,
      403: UsersModel.postUsersV2RefreshResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Gets a renewed user access token',
      description:
        'Gets a new valid user access token for a given previous access token and a refresh token.',
      operationId: 'postUsersV2Refresh',
    },
  })
  .post('/users/v2/tokenExchange', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.postUsersV2TokenExchangeHeaders,
    body: UsersModel.postUsersV2TokenExchangeBody,
    response: {
      200: UsersModel.postUsersV2TokenExchangeResponse200,
      400: UsersModel.postUsersV2TokenExchangeResponse400,
      401: UsersModel.postUsersV2TokenExchangeResponse401,
      403: UsersModel.postUsersV2TokenExchangeResponse403,
      404: UsersModel.postUsersV2TokenExchangeResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Gets a project-scoped user access token',
      description:
        'Takes user access token, requested scope and returns project-scoped user access token.\n',
      operationId: 'postUsersV2TokenExchange',
    },
  })
  .get('/users/v2/version', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.getUsersV2VersionResponse200, 500: t.Void() },
    detail: { tags: ['Users'], summary: 'Gets service version', operationId: 'getUsersV2Version' },
  })
