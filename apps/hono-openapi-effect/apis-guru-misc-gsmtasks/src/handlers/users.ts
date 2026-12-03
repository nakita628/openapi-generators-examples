import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AuthenticatedUserCreateSchema,
  AuthenticatedUserUpdateSchema,
  OnDutySchema,
  PaginatedUserListSchema,
  PatchedAuthenticatedUserUpdateSchema,
  UserSchema,
  UserActivationSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/',
    describeRoute({
      operationId: 'users_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedUserListSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedUserListSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthenticatedUserCreateSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthenticatedUserUpdateSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedAuthenticatedUserUpdateSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserActivationSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OnDutySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
