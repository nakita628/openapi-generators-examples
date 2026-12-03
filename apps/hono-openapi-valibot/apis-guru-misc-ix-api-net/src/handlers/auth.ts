import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AuthTokenSchema,
  AuthTokenRequestSchema,
  ProblemResponseSchema,
  RefreshTokenRequestSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/refresh',
    describeRoute({
      description:
        'Reauthenticate the API user, issue a new `access_token`\nand `refresh_token` pair by providing the `refresh_token`\nin the request body.',
      operationId: 'auth_token_refresh',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthTokenSchema) } },
          description: 'AuthToken',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/validation-error.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                        'https://errors.ix-api.net/v2/not-authenticated.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
      },
      security: [],
      tags: ['auth'],
    }),
    validator('json', RefreshTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token',
    describeRoute({
      description: 'Authenticate an API user identified by `api_key` and\n`api_secret`.',
      operationId: 'auth_token_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthTokenSchema) } },
          description: 'AuthToken',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/validation-error.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                        'https://errors.ix-api.net/v2/not-authenticated.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
      },
      security: [],
      tags: ['auth'],
    }),
    validator('json', AuthTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
