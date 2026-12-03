import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        access_token: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['eyJhbGciOiJI...'] }),
                        ),
                        expires: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.metadata({ examples: [900] }),
                        ),
                        refresh_token: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['yuOJkjdPXMd...'] }),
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        access_token: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['eyJhbGciOiJI...'] }),
                        ),
                        expires: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.metadata({ examples: [900] }),
                        ),
                        refresh_token: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Gy-caJMpmGTA...'] }),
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
    describeRoute({
      summary: 'Log Out',
      description: 'Log Out',
      tags: ['Authentication'],
      operationId: 'logout',
      responses: { '200': { description: 'Request successful' } },
    }),
    validator(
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
                v.partial(
                  v.object({
                    public: v.boolean(),
                    data: v.pipe(
                      v.array(v.string()),
                      v.metadata({ examples: [['github', 'facebook']] }),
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
                v.partial(
                  v.object({
                    public: v.boolean(),
                    data: v.partial(v.object({ token: v.string() })),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator('param', v.object({ provider: v.string() })),
    validator('query', v.partial(v.object({ redirect: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
