import { Elysia, t } from 'elysia'
import {
  AccountCreateUpdatePayloadSchema,
  AccountUserSchema,
  AccountUserCreateUpdatePayloadSchema,
  AgentBotSchema,
  BadRequestErrorSchema,
  PlatformAccountSchema,
  PlatformAgentBotCreateUpdatePayloadSchema,
  RequestErrorSchema,
  UserSchema,
  UserCreateUpdatePayloadSchema,
} from '../../components/schemas'
import { PlatformModel } from './model'

export const platform = new Elysia()
  .model({
    AccountCreateUpdatePayload: AccountCreateUpdatePayloadSchema,
    AccountUser: AccountUserSchema,
    AccountUserCreateUpdatePayload: AccountUserCreateUpdatePayloadSchema,
    AgentBot: AgentBotSchema,
    BadRequestError: BadRequestErrorSchema,
    PlatformAccount: PlatformAccountSchema,
    PlatformAgentBotCreateUpdatePayload: PlatformAgentBotCreateUpdatePayloadSchema,
    RequestError: RequestErrorSchema,
    User: UserSchema,
    UserCreateUpdatePayload: UserCreateUpdatePayloadSchema,
  })
  .post('/platform/api/v1/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCreateUpdatePayload',
    response: { 200: 'PlatformAccount', 401: 'BadRequestError' },
    detail: {
      tags: ['Accounts'],
      summary: 'Create an Account',
      description: 'Create an Account',
      operationId: 'create-an-account',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .get('/platform/api/v1/accounts/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getDetailsOfAnAccountParams,
    response: { 200: 'PlatformAccount', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Accounts'],
      summary: 'Get an account details',
      description: 'Get the details of an account',
      operationId: 'get-details-of-an-account',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .delete('/platform/api/v1/accounts/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.deleteAnAccountParams,
    response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Accounts'],
      summary: 'Delete an Account',
      description: 'Delete an Account',
      operationId: 'delete-an-account',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .patch('/platform/api/v1/accounts/:account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.updateAnAccountParams,
    body: 'AccountCreateUpdatePayload',
    response: { 200: 'PlatformAccount', 401: 'BadRequestError' },
    detail: {
      tags: ['Accounts'],
      summary: 'Update an account',
      description: "Update an account's attributes",
      operationId: 'update-an-account',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .get('/platform/api/v1/accounts/:account_id/account_users', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.listAllAccountUsersParams,
    response: { 200: 'AccountUser', 401: 'BadRequestError' },
    detail: {
      tags: ['Account Users'],
      summary: 'List all Account Users',
      description: 'List all account users',
      operationId: 'list-all-account-users',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .post('/platform/api/v1/accounts/:account_id/account_users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.createAnAccountUserParams,
    body: 'AccountUserCreateUpdatePayload',
    response: { 200: PlatformModel.createAnAccountUserResponse200, 401: 'BadRequestError' },
    detail: {
      tags: ['Account Users'],
      summary: 'Create an Account User',
      description: 'Create an Account User',
      operationId: 'create-an-account-user',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .delete('/platform/api/v1/accounts/:account_id/account_users', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.deleteAnAccountUserParams,
    response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Account Users'],
      summary: 'Delete an Account User',
      description: 'Delete an Account User',
      operationId: 'delete-an-account-user',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .get('/platform/api/v1/agent_bots', () => { throw new Error('Not implemented') }, {
    response: { 200: PlatformModel.listAllAgentBotsResponse200, 401: 'BadRequestError' },
    detail: {
      tags: ['AgentBots'],
      summary: 'List all AgentBots',
      description: 'List all agent bots available',
      operationId: 'list-all-agent-bots',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .post('/platform/api/v1/agent_bots', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlatformAgentBotCreateUpdatePayload',
    response: { 200: 'AgentBot', 401: 'BadRequestError' },
    detail: {
      tags: ['AgentBots'],
      summary: 'Create an Agent Bot',
      description: 'Create an agent bot',
      operationId: 'create-an-agent-bot',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .get('/platform/api/v1/agent_bots/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getDetailsOfASingleAgentBotParams,
    response: { 200: 'AgentBot', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['AgentBots'],
      summary: 'Get an agent bot details',
      description: 'Get the details of an agent bot',
      operationId: 'get-details-of-a-single-agent-bot',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .delete('/platform/api/v1/agent_bots/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.deleteAnAgentBotParams,
    response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['AgentBots'],
      summary: 'Delete an AgentBot',
      description: 'Delete an AgentBot',
      operationId: 'delete-an-agent-bot',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .patch('/platform/api/v1/agent_bots/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.updateAnAgentBotParams,
    body: 'PlatformAgentBotCreateUpdatePayload',
    response: { 200: 'AgentBot', 401: 'BadRequestError' },
    detail: {
      tags: ['AgentBots'],
      summary: 'Update an agent bot',
      description: "Update an agent bot's attributes",
      operationId: 'update-an-agent-bot',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .post('/platform/api/v1/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserCreateUpdatePayload',
    response: { 200: 'User', 401: 'BadRequestError' },
    detail: {
      tags: ['Users'],
      summary: 'Create a User',
      description: 'Create a User',
      operationId: 'create-a-user',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .get('/platform/api/v1/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getDetailsOfAUserParams,
    response: { 200: 'User', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Users'],
      summary: 'Get an user details',
      description: 'Get the details of an user',
      operationId: 'get-details-of-a-user',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .delete('/platform/api/v1/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.deleteAUserParams,
    response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Users'],
      summary: 'Delete a User',
      description: 'Delete a User',
      operationId: 'delete-a-user',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .patch('/platform/api/v1/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.updateAUserParams,
    body: 'UserCreateUpdatePayload',
    response: { 200: 'User', 401: 'BadRequestError' },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description: "Update a user's attributes",
      operationId: 'update-a-user',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .get('/platform/api/v1/users/:id/login', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getSsoUrlOfAUserParams,
    response: {
      200: PlatformModel.getSsoUrlOfAUserResponse200,
      401: 'BadRequestError',
      404: 'BadRequestError',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get User SSO Link',
      description: 'Get the sso link of a user',
      operationId: 'get-sso-url-of-a-user',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
  .post('/platform/api/v1/users/:id/token', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.postUserTokenParams,
    response: { 200: PlatformModel.postUserTokenResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get User Access Token',
      description: 'Get the access token of a user',
      operationId: 'post-user-token',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
    },
  })
