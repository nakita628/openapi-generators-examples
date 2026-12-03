import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z
                    .object({
                      access_token: z
                        .string()
                        .meta({ examples: ['eyJhbGciOiJI...'] })
                        .exactOptional(),
                      expires: z
                        .int()
                        .meta({ examples: [900] })
                        .exactOptional(),
                      refresh_token: z
                        .string()
                        .meta({ examples: ['yuOJkjdPXMd...'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.object({
                  data: z
                    .object({
                      access_token: z
                        .string()
                        .meta({ examples: ['eyJhbGciOiJI...'] })
                        .exactOptional(),
                      expires: z
                        .int()
                        .meta({ examples: [900] })
                        .exactOptional(),
                      refresh_token: z
                        .string()
                        .meta({ examples: ['Gy-caJMpmGTA...'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Log Out',
      description: 'Log Out',
      tags: ['Authentication'],
      operationId: 'logout',
      responses: { '200': { description: 'Request successful' } },
    }),
    validator(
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
                z.object({
                  public: z.boolean().exactOptional(),
                  data: z
                    .array(z.string())
                    .meta({ examples: [['github', 'facebook']] })
                    .exactOptional(),
                }),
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
                z.object({
                  public: z.boolean().exactOptional(),
                  data: z.object({ token: z.string().exactOptional() }).exactOptional(),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator('param', z.object({ provider: z.string() })),
    validator('query', z.object({ redirect: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
