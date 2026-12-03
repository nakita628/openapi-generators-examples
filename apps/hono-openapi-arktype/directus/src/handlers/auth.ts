import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'data?': type({
                    'access_token?': 'string',
                    'expires?': 'number.integer',
                    'refresh_token?': 'string',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        email: type('string').describe(
          "Email address of the user you're retrieving the access token for.",
        ),
        password: type('string').describe('Password of the user.'),
        'mode?': type("'json' | 'cookie' | 'session'").describe(
          'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        ),
        'otp?': type('string').describe("The user's one-time-password (if MFA is enabled)."),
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
                type({
                  'data?': type({
                    'access_token?': 'string',
                    'expires?': 'number.integer',
                    'refresh_token?': 'string',
                  }),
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
      type({
        'refresh_token?': type('string').describe(
          "JWT access token you want to refresh. This token can't be expired.",
        ),
        'mode?': type("'json' | 'cookie' | 'session'").describe(
          'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        ),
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
      type({
        'refresh_token?': type('string').describe(
          "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
        ),
        'mode?': type("'json' | 'cookie' | 'session'").describe(
          'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
        ),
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
      type({
        email: type('string').describe("Email address of the user you're requesting a reset for."),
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
      type({
        token: type('string').describe('One-time use JWT token that is used to verify the user.'),
        password: type('string').describe('New password for the user.'),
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
              schema: resolver(type({ 'public?': 'boolean', 'data?': 'string[]' })),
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
                type({ 'public?': 'boolean', 'data?': type({ 'token?': 'string' }) }),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator('param', type({ provider: 'string' })),
    validator('query', type({ 'redirect?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
