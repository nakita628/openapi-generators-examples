import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  PasswordResetBodySchema,
  UserSchema,
  UserResponseSchema,
  UsersSchema,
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

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      operationId: 'GetUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UsersSchema)) } },
          description: 'A list of users',
        },
        default: ServerErrorResponse,
      },
      summary: 'List all users',
      tags: ['Users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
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
    '/users',
    describeRoute({
      operationId: 'PostUsers',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'User created',
        },
        default: ServerErrorResponse,
      },
      summary: 'Create a user',
      tags: ['Users'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userID',
    describeRoute({
      operationId: 'GetUsersID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'User details',
        },
        default: ServerErrorResponse,
      },
      summary: 'Retrieve a user',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userID',
    describeRoute({
      operationId: 'DeleteUsersID',
      responses: { '204': { description: 'User deleted' }, default: ServerErrorResponse },
      summary: 'Delete a user',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userID',
    describeRoute({
      operationId: 'PatchUsersID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'User updated',
        },
        default: ServerErrorResponse,
      },
      summary: 'Update a user',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userID/password',
    describeRoute({
      operationId: 'PostUsersIDPassword',
      responses: {
        '204': { description: 'Password successfully updated' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unsuccessful authentication',
        },
      },
      security: [{ BasicAuth: [] }],
      summary: 'Update a password',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PasswordResetBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
