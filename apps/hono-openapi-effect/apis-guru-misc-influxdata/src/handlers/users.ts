import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  PasswordResetBodySchema,
  UserSchema,
  UserResponseSchema,
  UsersSchema,
  ServerErrorResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      operationId: 'GetUsers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UsersSchema)) },
          },
          description: 'A list of users',
        },
        default: ServerErrorResponse,
      },
      summary: 'List all users',
      tags: ['Users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          after: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userID',
    describeRoute({
      operationId: 'GetUsersID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'User details',
        },
        default: ServerErrorResponse,
      },
      summary: 'Retrieve a user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'User updated',
        },
        default: ServerErrorResponse,
      },
      summary: 'Update a user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userID/password',
    describeRoute({
      operationId: 'PostUsersIDPassword',
      responses: {
        '204': { description: 'Password successfully updated' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unsuccessful authentication',
        },
      },
      security: [{ BasicAuth: [] }],
      summary: 'Update a password',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PasswordResetBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
