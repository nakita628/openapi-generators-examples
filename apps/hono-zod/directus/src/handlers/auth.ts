import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: "Email address of the user you're retrieving the access token for.",
            examples: ['admin@example.com'],
          }),
        password: z.string().meta({ description: 'Password of the user.', examples: ['password'] }),
        mode: z
          .enum(['json', 'cookie', 'session'])
          .default('json')
          .meta({
            description:
              'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
          })
          .exactOptional(),
        otp: z
          .string()
          .meta({ description: "The user's one-time-password (if MFA is enabled)." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/refresh',
    sValidator(
      'json',
      z.object({
        refresh_token: z
          .string()
          .meta({
            description: "JWT access token you want to refresh. This token can't be expired.",
            examples: ['eyJ0eXAiOiJKV...'],
          })
          .exactOptional(),
        mode: z
          .enum(['json', 'cookie', 'session'])
          .default('json')
          .meta({
            description:
              'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    sValidator(
      'json',
      z.object({
        refresh_token: z
          .string()
          .meta({
            description:
              "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
            examples: ['eyJ0eXAiOiJKV...'],
          })
          .exactOptional(),
        mode: z
          .enum(['json', 'cookie', 'session'])
          .meta({
            description:
              'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password/request',
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: "Email address of the user you're requesting a reset for.",
            examples: ['admin@example.com'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password/reset',
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .meta({
            description: 'One-time use JWT token that is used to verify the user.',
            examples: ['eyJ0eXAiOiJKV1Qi...'],
          }),
        password: z
          .string()
          .meta({ description: 'New password for the user.', examples: ['password'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/oauth', (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/oauth/:provider',
    sValidator('param', z.object({ provider: z.string() })),
    sValidator('query', z.object({ redirect: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
