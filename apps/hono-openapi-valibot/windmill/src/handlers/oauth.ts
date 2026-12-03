import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('param', v.object({ client_name: v.string() })),
    validator('json', v.partial(v.object({ code: v.string(), state: v.string() }))),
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('json', v.object({ code: v.string(), state: v.string() })),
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
      v.object({
        bot_token: v.pipe(
          v.string(),
          v.description('xoxb-... bot token obtained at api.slack.com/apps'),
        ),
        team_id: v.string(),
        team_name: v.string(),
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
    validator('param', v.object({ client_name: v.string() })),
    validator(
      'json',
      v.object({
        code: v.string(),
        state: v.string(),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
            ),
          ),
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
                v.object({
                  oauth: v.array(
                    v.object({ type: v.string(), display_name: v.optional(v.string()) }),
                  ),
                  saml: v.optional(v.string()),
                  auto_login: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'provider type to auto-redirect to on login (oauth key or "saml")',
                      ),
                    ),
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
                v.array(
                  v.object({
                    name: v.string(),
                    supports_client_credentials: v.boolean(),
                    supports_authorization_code: v.pipe(
                      v.boolean(),
                      v.description(
                        'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
                      ),
                    ),
                    has_shared_credentials: v.pipe(
                      v.boolean(),
                      v.description(
                        'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
                      ),
                    ),
                    shares_client_credentials: v.pipe(
                      v.boolean(),
                      v.description(
                        "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
                      ),
                    ),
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
                v.partial(
                  v.object({
                    extra_params: v.object({}),
                    scopes: v.array(v.string()),
                    grant_types: v.array(v.string()),
                    client_credentials_configured: v.pipe(
                      v.boolean(),
                      v.description(
                        'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ client: v.string() })),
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('client name, the key of the entry in the instance OAuth setting'),
        ),
        entry: v.pipe(
          v.object({}),
          v.description('the entry as stored in the instance OAuth setting'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
