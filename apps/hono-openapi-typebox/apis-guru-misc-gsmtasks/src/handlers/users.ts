import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthenticatedUserCreateSchema,
  AuthenticatedUserUpdateSchema,
  OnDutySchema,
  PaginatedUserListSchema,
  PatchedAuthenticatedUserUpdateSchema,
  UserSchema,
  UserActivationSchema,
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
    '/users/',
    describeRoute({
      operationId: 'users_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedUserListSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedUserListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/',
    describeRoute({
      operationId: 'users_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AuthenticatedUserCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/',
    describeRoute({
      operationId: 'users_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/',
    describeRoute({
      operationId: 'users_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AuthenticatedUserUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/',
    describeRoute({
      operationId: 'users_destroy',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id/',
    describeRoute({
      operationId: 'users_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedAuthenticatedUserUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/activate/',
    describeRoute({
      operationId: 'users_activate_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserActivationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/on_duty/',
    describeRoute({
      operationId: 'users_on_duty_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/on_duty/',
    describeRoute({
      operationId: 'users_on_duty_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OnDutySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/on_duty/',
    describeRoute({
      operationId: 'users_on_duty_destroy',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
