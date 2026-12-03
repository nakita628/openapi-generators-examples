import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TokenResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ code: Type.Optional(Type.String()), state: Type.Optional(Type.String()) }),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ code: Type.String(), state: Type.String() })),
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
      toStandardSchemaV1(
        Type.Object({
          bot_token: Type.String({
            description: 'xoxb-... bot token obtained at api.slack.com/apps',
          }),
          team_id: Type.String(),
          team_name: Type.String(),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TokenResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          code: Type.String(),
          state: Type.String(),
          params: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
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
                toStandardSchemaV1(
                  Type.Object({
                    oauth: Type.Array(
                      Type.Object({
                        type: Type.String(),
                        display_name: Type.Optional(Type.String()),
                      }),
                    ),
                    saml: Type.Optional(Type.String()),
                    auto_login: Type.Optional(
                      Type.String({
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      name: Type.String(),
                      supports_client_credentials: Type.Boolean(),
                      supports_authorization_code: Type.Boolean({
                        description:
                          'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
                      }),
                      has_shared_credentials: Type.Boolean({
                        description:
                          'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
                      }),
                      shares_client_credentials: Type.Boolean({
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
                toStandardSchemaV1(
                  Type.Object({
                    extra_params: Type.Optional(Type.Object({})),
                    scopes: Type.Optional(Type.Array(Type.String())),
                    grant_types: Type.Optional(Type.Array(Type.String())),
                    client_credentials_configured: Type.Optional(
                      Type.Boolean({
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
    validator('param', toStandardSchemaV1(Type.Object({ client: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'client name, the key of the entry in the instance OAuth setting',
          }),
          entry: Type.Object(
            {},
            { description: 'the entry as stored in the instance OAuth setting' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
