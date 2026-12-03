import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { UnauthorizedErrorResponse } from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    describeRoute({
      summary: 'Retrieve a Temporary Access Token',
      description: 'Retrieve a Temporary Access Token',
      tags: ['Authentication'],
      operationId: 'login',
      responses: {
        '200': {
          description: 'Successful authentification',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        access_token: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJI...'] }),
                        ),
                        expires: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [900],
                          }),
                        ),
                        refresh_token: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['yuOJkjdPXMd...'] }),
                        ),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: "Email address of the user you're retrieving the access token for.",
            jsonSchemaExamples: ['admin@example.com'],
          }),
          password: Schema.String.annotate({
            description: 'Password of the user.',
            jsonSchemaExamples: ['password'],
          }),
          mode: Schema.Literals(['json', 'cookie', 'session'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('json')))
            .annotate({
              description:
                'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
            }),
          otp: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's one-time-password (if MFA is enabled).",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/refresh',
    describeRoute({
      summary: 'Refresh Token',
      description: 'Refresh a Temporary Access Token.',
      tags: ['Authentication'],
      operationId: 'refresh',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        access_token: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJI...'] }),
                        ),
                        expires: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [900],
                          }),
                        ),
                        refresh_token: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Gy-caJMpmGTA...'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description: "JWT access token you want to refresh. This token can't be expired.",
              jsonSchemaExamples: ['eyJ0eXAiOiJKV...'],
            }),
          ),
          mode: Schema.Literals(['json', 'cookie', 'session'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('json')))
            .annotate({
              description:
                'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    describeRoute({
      summary: 'Log Out',
      description: 'Log Out',
      tags: ['Authentication'],
      operationId: 'logout',
      responses: { '200': { description: 'Request successful' } },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
              jsonSchemaExamples: ['eyJ0eXAiOiJKV...'],
            }),
          ),
          mode: Schema.optionalKey(
            Schema.Literals(['json', 'cookie', 'session']).annotate({
              description:
                'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password/request',
    describeRoute({
      tags: ['Authentication'],
      operationId: 'passwordRequest',
      summary: 'Request a Password Reset',
      description:
        'Request that a password reset email be sent. This does not apply to users authenticated through external providers (OAuth, SAML, LDAP, etc.).',
      responses: { '401': UnauthorizedErrorResponse },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: "Email address of the user you're requesting a reset for.",
            jsonSchemaExamples: ['admin@example.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password/reset',
    describeRoute({
      tags: ['Authentication'],
      operationId: 'passwordReset',
      summary: 'Reset a Password',
      description:
        'The request a password reset endpoint sends an email with a link to the admin app which in turn uses this endpoint to allow the user to reset their password.',
      responses: { '401': UnauthorizedErrorResponse },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description: 'One-time use JWT token that is used to verify the user.',
            jsonSchemaExamples: ['eyJ0eXAiOiJKV1Qi...'],
          }),
          password: Schema.String.annotate({
            description: 'New password for the user.',
            jsonSchemaExamples: ['password'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/oauth',
    describeRoute({
      tags: ['Authentication'],
      operationId: 'oauth',
      summary: 'List OAuth Providers',
      description: 'List configured OAuth providers.',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    public: Schema.optionalKey(Schema.Boolean),
                    data: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        jsonSchemaExamples: [['github', 'facebook']],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/oauth/:provider',
    describeRoute({
      summary: 'Authenticated using an OAuth provider',
      description: 'Start OAuth flow using the specified provider',
      tags: ['Authentication'],
      operationId: 'oauthProvider',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    public: Schema.optionalKey(Schema.Boolean),
                    data: Schema.optionalKey(
                      Schema.Struct({ token: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ redirect: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
