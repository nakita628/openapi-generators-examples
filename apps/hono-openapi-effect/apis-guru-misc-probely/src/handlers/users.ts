import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  IdSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserTitleSchema,
  BadRequestErrorResponse,
  ForbiddenErrorResponse,
  NoContentResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
  UserResponse,
  UserListResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/',
    describeRoute({
      responses: { '200': UserListResponse, '401': UnauthorizedErrorResponse },
      summary: 'List users',
      tags: ['Users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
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
      responses: { '201': UserResponse },
      summary: 'Create/Reactivate a user.',
      tags: ['Users'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: UserEmailSchema,
          is_admin: Schema.optionalKey(UserIsAdminSchema),
          name: UserNameSchema,
          title: Schema.optionalKey(UserTitleSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/',
    describeRoute({
      responses: {
        '200': UserResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/',
    describeRoute({
      responses: {
        '200': UserResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: UserEmailSchema,
          is_admin: Schema.optionalKey(UserIsAdminSchema),
          name: UserNameSchema,
          title: Schema.optionalKey(UserTitleSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/',
    describeRoute({
      responses: {
        '204': NoContentResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Deactivate a user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id/',
    describeRoute({
      responses: {
        '200': UserResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: UserEmailSchema,
          is_admin: Schema.optionalKey(UserIsAdminSchema),
          name: UserNameSchema,
          title: Schema.optionalKey(UserTitleSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
