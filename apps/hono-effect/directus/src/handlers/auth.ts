import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/auth/oauth', (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/oauth/:provider',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ redirect: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
