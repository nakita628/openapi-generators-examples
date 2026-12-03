import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TokenResponseSchema } from '../components'

export const oauthHandler = new Hono()
  .post(
    '/oauth/login_callback/:client_name',
    describeRoute({
      security: [],
      summary: 'login with oauth authorization flow',
      operationId: 'loginWithOauth',
      tags: ['user'],
      responses: {
        '200': {
          description:
            'Successfully authenticated. The session ID is returned in a cookie named `token` and as plaintext response. Preferred method of authorization is through the bearer token. The cookie is only for browser convenience.\n',
          headers: {
            'Set-Cookie': {
              schema: { type: 'string', example: 'token=abcde12345; Path=/; HttpOnly' },
            },
          },
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ client_name: 'string' })),
    validator('json', type({ 'code?': 'string', 'state?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_callback',
    describeRoute({
      summary: 'connect slack callback instance',
      operationId: 'connectSlackCallbackInstance',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'success message',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', type({ code: 'string', state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_slack_instance',
    describeRoute({
      summary: 'connect slack instance (non-interactive; pre-minted bot token)',
      operationId: 'connectSlackInstance',
      tags: ['oauth'],
      responses: { '200': { description: 'status' } },
    }),
    validator(
      'json',
      type({
        bot_token: type('string').describe('xoxb-... bot token obtained at api.slack.com/apps'),
        team_id: 'string',
        team_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/connect_callback/:client_name',
    describeRoute({
      summary: 'connect callback',
      operationId: 'connectCallback',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'oauth token',
          content: { 'application/json': { schema: resolver(TokenResponseSchema) } },
        },
      },
    }),
    validator('param', type({ client_name: 'string' })),
    validator(
      'json',
      type({
        code: 'string',
        state: 'string',
        'params?': type({ '[string]': 'string' }).describe(
          "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/list_logins',
    describeRoute({
      summary: 'list oauth logins',
      operationId: 'listOAuthLogins',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'list of oauth and saml login clients',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  oauth: type(type({ type: 'string', 'display_name?': 'string' })).array(),
                  'saml?': 'string',
                  'auto_login?': type('string').describe(
                    'provider type to auto-redirect to on login (oauth key or "saml")',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/list_connects',
    describeRoute({
      summary: 'list oauth connects',
      operationId: 'listOAuthConnects',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'list of oauth connects clients',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    name: 'string',
                    supports_client_credentials: 'boolean',
                    supports_authorization_code: type('boolean').describe(
                      'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
                    ),
                    has_shared_credentials: type('boolean').describe(
                      'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
                    ),
                    shares_client_credentials: type('boolean').describe(
                      "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
                    ),
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/get_connect/:client',
    describeRoute({
      summary: 'get oauth connect',
      operationId: 'getOAuthConnect',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'extra_params?': type({}),
                  'scopes?': 'string[]',
                  'grant_types?': 'string[]',
                  'client_credentials_configured?': type('boolean').describe(
                    'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ client: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/test_client_credentials',
    describeRoute({
      summary: "test an instance OAuth entry's client credentials",
      description:
        'Runs the client-credentials token exchange with an instance OAuth entry, saved or not. Superadmin only.',
      operationId: 'testOAuthClientCredentials',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'the exchange returned a token',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'json',
      type({
        name: type('string').describe(
          'client name, the key of the entry in the instance OAuth setting',
        ),
        entry: type({}).describe('the entry as stored in the instance OAuth setting'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
