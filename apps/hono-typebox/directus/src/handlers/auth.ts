import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: "Email address of the user you're retrieving the access token for.",
          examples: ['admin@example.com'],
        }),
        password: Type.String({ description: 'Password of the user.', examples: ['password'] }),
        mode: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('cookie'), Type.Literal('session')], {
            description:
              'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
            default: 'json',
          }),
        ),
        otp: Type.Optional(
          Type.String({ description: "The user's one-time-password (if MFA is enabled)." }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/refresh',
    tbValidator(
      'json',
      Type.Object({
        refresh_token: Type.Optional(
          Type.String({
            description: "JWT access token you want to refresh. This token can't be expired.",
            examples: ['eyJ0eXAiOiJKV...'],
          }),
        ),
        mode: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('cookie'), Type.Literal('session')], {
            description:
              'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
            default: 'json',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    tbValidator(
      'json',
      Type.Object({
        refresh_token: Type.Optional(
          Type.String({
            description:
              "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
            examples: ['eyJ0eXAiOiJKV...'],
          }),
        ),
        mode: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('cookie'), Type.Literal('session')], {
            description:
              'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password/request',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: "Email address of the user you're requesting a reset for.",
          examples: ['admin@example.com'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password/reset',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({
          description: 'One-time use JWT token that is used to verify the user.',
          examples: ['eyJ0eXAiOiJKV1Qi...'],
        }),
        password: Type.String({
          description: 'New password for the user.',
          examples: ['password'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/oauth', (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/oauth/:provider',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    tbValidator('query', Type.Object({ redirect: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
