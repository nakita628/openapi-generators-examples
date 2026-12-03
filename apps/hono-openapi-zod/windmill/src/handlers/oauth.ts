import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ client_name: z.string() })),
    validator(
      'json',
      z.object({ code: z.string().exactOptional(), state: z.string().exactOptional() }),
    ),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('json', z.object({ code: z.string(), state: z.string() })),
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
      z.object({
        bot_token: z
          .string()
          .meta({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
        team_id: z.string(),
        team_name: z.string(),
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
    validator('param', z.object({ client_name: z.string() })),
    validator(
      'json',
      z.object({
        code: z.string(),
        state: z.string(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
          })
          .exactOptional(),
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
                z.object({
                  oauth: z.array(
                    z.object({ type: z.string(), display_name: z.string().exactOptional() }),
                  ),
                  saml: z.string().exactOptional(),
                  auto_login: z
                    .string()
                    .meta({
                      description:
                        'provider type to auto-redirect to on login (oauth key or "saml")',
                    })
                    .exactOptional(),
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
                z.array(
                  z.object({
                    name: z.string(),
                    supports_client_credentials: z.boolean(),
                    supports_authorization_code: z
                      .boolean()
                      .meta({
                        description:
                          'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
                      }),
                    has_shared_credentials: z
                      .boolean()
                      .meta({
                        description:
                          'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
                      }),
                    shares_client_credentials: z
                      .boolean()
                      .meta({
                        description:
                          "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
                      }),
                  }),
                ),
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
                z.object({
                  extra_params: z.object({}).exactOptional(),
                  scopes: z.array(z.string()).exactOptional(),
                  grant_types: z.array(z.string()).exactOptional(),
                  client_credentials_configured: z
                    .boolean()
                    .meta({
                      description:
                        'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ client: z.string() })),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'client name, the key of the entry in the instance OAuth setting' }),
        entry: z
          .object({})
          .meta({ description: 'the entry as stored in the instance OAuth setting' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
