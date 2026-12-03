import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LoginRequestSchema,
  LoginResponseSchema,
  OAuth2TokenExchangeSchema,
  AuthProvidersResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/sessions',
    describeRoute({
      tags: ['Auth'],
      summary: 'Create session (login)',
      operationId: 'authSessionCreate',
      security: [],
      responses: {
        '201': {
          description: 'Session created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/sessions/:sessionId',
    describeRoute({
      tags: ['Auth'],
      summary: 'Close session (logout)',
      operationId: 'authSessionDelete',
      responses: {
        '204': { description: 'Session closed' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/providers',
    describeRoute({
      tags: ['Auth'],
      summary: 'List authentication providers',
      operationId: 'authProvidersList',
      security: [],
      responses: {
        '200': {
          description: 'Providers list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthProvidersResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '500': ServerErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/oauth2/:provider/redirect',
    describeRoute({
      tags: ['Auth'],
      summary: 'OAuth2 redirect',
      operationId: 'authOauth2Redirect',
      security: [],
      responses: {
        '302': { description: 'Redirect to provider' },
        '400': BadRequestResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/oauth2/:provider/callback',
    describeRoute({
      tags: ['Auth'],
      summary: 'OAuth2 callback',
      operationId: 'authOauth2Callback',
      security: [],
      responses: {
        '302': { description: 'Redirect after callback' },
        '400': BadRequestResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/oauth2/token',
    describeRoute({
      tags: ['Auth'],
      summary: 'Exchange one-time token for JWT',
      operationId: 'authOauth2TokenExchange',
      security: [],
      responses: {
        '201': {
          description: 'Token issued',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OAuth2TokenExchangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
