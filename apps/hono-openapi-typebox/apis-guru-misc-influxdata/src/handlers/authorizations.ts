import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthorizationSchema,
  AuthorizationPostRequestSchema,
  AuthorizationUpdateRequestSchema,
  AuthorizationsSchema,
  ServerErrorResponse,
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

export const authorizationsHandler = new Hono()
  .get(
    '/authorizations',
    describeRoute({
      operationId: 'GetAuthorizations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationsSchema)) },
          },
          description: 'A list of authorizations',
        },
        default: ServerErrorResponse,
      },
      summary: 'List all authorizations',
      tags: ['Authorizations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userID: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
          orgID: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorizations',
    describeRoute({
      operationId: 'PostAuthorizations',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationSchema)) },
          },
          description: 'Authorization created',
        },
        '400': ServerErrorResponse,
        default: ServerErrorResponse,
      },
      summary: 'Create an authorization',
      tags: ['Authorizations'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AuthorizationPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'GetAuthorizationsID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationSchema)) },
          },
          description: 'Authorization details',
        },
        default: ServerErrorResponse,
      },
      summary: 'Retrieve an authorization',
      tags: ['Authorizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'DeleteAuthorizationsID',
      responses: { '204': { description: 'Authorization deleted' }, default: ServerErrorResponse },
      summary: 'Delete an authorization',
      tags: ['Authorizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'PatchAuthorizationsID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationSchema)) },
          },
          description: 'The active or inactie authorization',
        },
        default: ServerErrorResponse,
      },
      summary: 'Update an authorization to be active or inactive',
      tags: ['Authorizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AuthorizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
