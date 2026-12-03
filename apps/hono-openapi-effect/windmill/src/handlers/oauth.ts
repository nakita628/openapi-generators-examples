import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_name: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String, state: Schema.String })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bot_token: Schema.String.annotate({
            description: 'xoxb-... bot token obtained at api.slack.com/apps',
          }),
          team_id: Schema.String,
          team_name: Schema.String,
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_name: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String,
          state: Schema.String,
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
            }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    oauth: Schema.Array(
                      Schema.Struct({
                        type: Schema.String,
                        display_name: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    saml: Schema.optionalKey(Schema.String),
                    auto_login: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'provider type to auto-redirect to on login (oauth key or "saml")',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.String,
                      supports_client_credentials: Schema.Boolean,
                      supports_authorization_code: Schema.Boolean.annotate({
                        description:
                          'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
                      }),
                      has_shared_credentials: Schema.Boolean.annotate({
                        description:
                          'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
                      }),
                      shares_client_credentials: Schema.Boolean.annotate({
                        description:
                          "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
                      }),
                    }),
                  ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    extra_params: Schema.optionalKey(Schema.Struct({})),
                    scopes: Schema.optionalKey(Schema.Array(Schema.String)),
                    grant_types: Schema.optionalKey(Schema.Array(Schema.String)),
                    client_credentials_configured: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'client name, the key of the entry in the instance OAuth setting',
          }),
          entry: Schema.Struct({}).annotate({
            description: 'the entry as stored in the instance OAuth setting',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
