import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CursorSchema,
  ResetCursorSchema,
  GenericErrorResponseResponse,
  IntrospectResponseResponse,
  ItemUsagesResponseResponse,
  SignInAttemptsResponseResponse,
  UnauthorizedErrorResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('json', toStandardSchemaV1(Type.Union([CursorSchema, ResetCursorSchema]))),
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
    validator('json', toStandardSchemaV1(Type.Union([CursorSchema, ResetCursorSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
