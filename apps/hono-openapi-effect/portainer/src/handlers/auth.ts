import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AuthAuthenticatePayloadSchema,
  AuthAuthenticateResponseSchema,
  AuthOauthPayloadSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth',
    describeRoute({
      description:
        '**Access policy**: public\nUse this environment(endpoint) to authenticate against Portainer using a username and password.',
      operationId: 'AuthenticateUser',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthAuthenticateResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '422': { description: 'Invalid Credentials' },
        '500': { description: 'Server error' },
      },
      summary: 'Authenticate',
      tags: ['auth'],
    }),
    validator('json', Schema.toStandardSchemaV1(AuthAuthenticatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    describeRoute({
      description: '**Access policy**: public',
      operationId: 'Logout',
      responses: { '204': { description: 'Success' }, '500': { description: 'Server error' } },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Logout',
      tags: ['auth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/oauth/validate',
    describeRoute({
      description: '**Access policy**: public',
      operationId: 'ValidateOAuth',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthAuthenticateResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '422': { description: 'Invalid Credentials' },
        '500': { description: 'Server error' },
      },
      summary: 'Authenticate with OAuth',
      tags: ['auth'],
    }),
    validator('json', Schema.toStandardSchemaV1(AuthOauthPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
