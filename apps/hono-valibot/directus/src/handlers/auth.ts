import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.string(),
          v.description("Email address of the user you're retrieving the access token for."),
          v.metadata({ examples: ['admin@example.com'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('Password of the user.'),
          v.metadata({ examples: ['password'] }),
        ),
        mode: v.pipe(
          v.optional(v.picklist(['json', 'cookie', 'session']), 'json'),
          v.description(
            'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
          ),
        ),
        otp: v.optional(
          v.pipe(v.string(), v.description("The user's one-time-password (if MFA is enabled).")),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/refresh',
    sValidator(
      'json',
      v.object({
        refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.description("JWT access token you want to refresh. This token can't be expired."),
            v.metadata({ examples: ['eyJ0eXAiOiJKV...'] }),
          ),
        ),
        mode: v.pipe(
          v.optional(v.picklist(['json', 'cookie', 'session']), 'json'),
          v.description(
            'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    sValidator(
      'json',
      v.partial(
        v.object({
          refresh_token: v.pipe(
            v.string(),
            v.description(
              "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
            ),
            v.metadata({ examples: ['eyJ0eXAiOiJKV...'] }),
          ),
          mode: v.pipe(
            v.picklist(['json', 'cookie', 'session']),
            v.description(
              'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
            ),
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
      v.object({
        email: v.pipe(
          v.string(),
          v.description("Email address of the user you're requesting a reset for."),
          v.metadata({ examples: ['admin@example.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password/reset',
    sValidator(
      'json',
      v.object({
        token: v.pipe(
          v.string(),
          v.description('One-time use JWT token that is used to verify the user.'),
          v.metadata({ examples: ['eyJ0eXAiOiJKV1Qi...'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('New password for the user.'),
          v.metadata({ examples: ['password'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/oauth', (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/oauth/:provider',
    sValidator('param', v.object({ provider: v.string() })),
    sValidator('query', v.partial(v.object({ redirect: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
