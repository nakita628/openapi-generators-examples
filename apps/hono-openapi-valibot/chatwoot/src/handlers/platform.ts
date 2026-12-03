import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestErrorSchema,
  UserSchema,
  AgentBotSchema,
  AccountUserSchema,
  PlatformAccountSchema,
  AccountCreateUpdatePayloadSchema,
  AccountUserCreateUpdatePayloadSchema,
  PlatformAgentBotCreateUpdatePayloadSchema,
  UserCreateUpdatePayloadSchema,
} from '../components'

export const platformHandler = new Hono()
  .post(
    '/platform/api/v1/accounts',
    describeRoute({
      tags: ['Accounts'],
      operationId: 'create-an-account',
      summary: 'Create an Account',
      description: 'Create an Account',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PlatformAccountSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator('json', AccountCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/api/v1/accounts/:account_id',
    describeRoute({
      tags: ['Accounts'],
      operationId: 'get-details-of-an-account',
      summary: 'Get an account details',
      description: 'Get the details of an account',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PlatformAccountSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given account does not exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/platform/api/v1/accounts/:account_id',
    describeRoute({
      tags: ['Accounts'],
      operationId: 'delete-an-account',
      summary: 'Delete an Account',
      description: 'Delete an Account',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The account does not exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/platform/api/v1/accounts/:account_id',
    describeRoute({
      tags: ['Accounts'],
      operationId: 'update-an-account',
      summary: 'Update an account',
      description: "Update an account's attributes",
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PlatformAccountSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AccountCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/api/v1/accounts/:account_id/account_users',
    describeRoute({
      tags: ['Account Users'],
      operationId: 'list-all-account-users',
      summary: 'List all Account Users',
      description: 'List all account users',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AccountUserSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/api/v1/accounts/:account_id/account_users',
    describeRoute({
      tags: ['Account Users'],
      operationId: 'create-an-account-user',
      summary: 'Create an Account User',
      description: 'Create an Account User',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    account_id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The ID of the account'),
                    ),
                    user_id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The ID of the user'),
                    ),
                    role: v.pipe(
                      v.string(),
                      v.description('whether user is an administrator or agent'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AccountUserCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/platform/api/v1/accounts/:account_id/account_users',
    describeRoute({
      tags: ['Account Users'],
      operationId: 'delete-an-account-user',
      summary: 'Delete an Account User',
      description: 'Delete an Account User',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The account does not exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/api/v1/agent_bots',
    describeRoute({
      tags: ['AgentBots'],
      operationId: 'list-all-agent-bots',
      summary: 'List all AgentBots',
      description: 'List all agent bots available',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.array(AgentBotSchema), v.description('Array of agent bots')),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/api/v1/agent_bots',
    describeRoute({
      tags: ['AgentBots'],
      operationId: 'create-an-agent-bot',
      summary: 'Create an Agent Bot',
      description: 'Create an agent bot',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AgentBotSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator('json', PlatformAgentBotCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/api/v1/agent_bots/:id',
    describeRoute({
      tags: ['AgentBots'],
      operationId: 'get-details-of-a-single-agent-bot',
      summary: 'Get an agent bot details',
      description: 'Get the details of an agent bot',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AgentBotSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given agent bot ID does not exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/platform/api/v1/agent_bots/:id',
    describeRoute({
      tags: ['AgentBots'],
      operationId: 'delete-an-agent-bot',
      summary: 'Delete an AgentBot',
      description: 'Delete an AgentBot',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The agent bot does not exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/platform/api/v1/agent_bots/:id',
    describeRoute({
      tags: ['AgentBots'],
      operationId: 'update-an-agent-bot',
      summary: 'Update an agent bot',
      description: "Update an agent bot's attributes",
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AgentBotSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', PlatformAgentBotCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/api/v1/users',
    describeRoute({
      tags: ['Users'],
      operationId: 'create-a-user',
      summary: 'Create a User',
      description: 'Create a User',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator('json', UserCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/api/v1/users/:id',
    describeRoute({
      tags: ['Users'],
      operationId: 'get-details-of-a-user',
      summary: 'Get an user details',
      description: 'Get the details of an user',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given user does not exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/platform/api/v1/users/:id',
    describeRoute({
      tags: ['Users'],
      operationId: 'delete-a-user',
      summary: 'Delete a User',
      description: 'Delete a User',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The user does not exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/platform/api/v1/users/:id',
    describeRoute({
      tags: ['Users'],
      operationId: 'update-a-user',
      summary: 'Update a user',
      description: "Update a user's attributes",
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', UserCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/api/v1/users/:id/login',
    describeRoute({
      tags: ['Users'],
      operationId: 'get-sso-url-of-a-user',
      summary: 'Get User SSO Link',
      description: 'Get the sso link of a user',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    url: v.pipe(v.string(), v.description('SSO url to autenticate the user')),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given user does not exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/api/v1/users/:id/token',
    describeRoute({
      tags: ['Users'],
      operationId: 'post-user-token',
      summary: 'Get User Access Token',
      description: 'Get the access token of a user',
      security: [{ platformAppBearerAuth: [] }, { platformAppApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    access_token: v.pipe(v.string(), v.description('Access token of the user')),
                    expiry: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Expiry timestamp'),
                    ),
                    user: v.partial(
                      v.object({
                        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User ID')),
                        name: v.pipe(v.string(), v.description("User's full name")),
                        display_name: v.pipe(v.string(), v.description("User's display name")),
                        email: v.pipe(v.string(), v.description("User's email address")),
                        pubsub_token: v.pipe(v.string(), v.description("User's pubsub token")),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'The given user does not exist' },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
