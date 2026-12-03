import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CursorSchema,
  ResetCursorSchema,
  GenericErrorResponseResponse,
  IntrospectResponseResponse,
  ItemUsagesResponseResponse,
  SignInAttemptsResponseResponse,
  UnauthorizedErrorResponseResponse,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/auth/introspect',
    describeRoute({
      operationId: 'getAuthIntrospect',
      responses: {
        '200': IntrospectResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        default: GenericErrorResponseResponse,
      },
      security: [{ jwtsa: [] }],
      summary: 'Performs introspection of the provided Bearer JWT token',
      tags: ['auth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/itemusages',
    describeRoute({
      description: 'This endpoint requires your JSON Web Token to have the *itemusages* feature.',
      operationId: 'getItemUsages',
      responses: {
        '200': ItemUsagesResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        default: GenericErrorResponseResponse,
      },
      security: [{ jwtsa: [] }],
      summary: 'Retrieves item usages',
      tags: ['api-v1'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Union([CursorSchema, ResetCursorSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/signinattempts',
    describeRoute({
      description:
        'This endpoint requires your JSON Web Token to have the *signinattempts* feature.',
      operationId: 'getSignInAttempts',
      responses: {
        '200': SignInAttemptsResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        default: GenericErrorResponseResponse,
      },
      security: [{ jwtsa: [] }],
      summary: 'Retrieves sign-in attempts',
      tags: ['api-v1'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Union([CursorSchema, ResetCursorSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
