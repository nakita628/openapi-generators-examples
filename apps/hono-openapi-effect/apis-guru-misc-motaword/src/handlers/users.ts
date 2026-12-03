import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AvailableVendorsFilterSchema,
  EmailSchema,
  ErrorSchema,
  FilterVendorRequestSchema,
  OperationStatusSchema,
  UserSchema,
  UserListSchema,
  VendorTagSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description: 'Get a list of platform users',
      operationId: 'getUsers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserListSchema)) },
          },
          description: 'User list',
        },
      },
      summary: 'Get a list of platform users',
      tags: ['User'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
          per_page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
          user_type: Schema.Literals(['vendor', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          search: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description: 'Create a new platform user',
      operationId: 'createUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'Created user',
        },
      },
      summary: 'Create a new user',
      tags: ['User'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notify: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/available-vendors',
    describeRoute({
      description: 'Get a list of vendors available for the criteria given',
      operationId: 'getAvailableVendors',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserListSchema)) },
          },
          description: 'User list',
        },
      },
      summary: 'Get a list of vendors available for the criteria given',
      tags: ['Vendor'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'with[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('user'))),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AvailableVendorsFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/filter',
    describeRoute({
      description: 'Get a list of vendors available for the criteria given',
      operationId: 'getFilteredVendors',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserListSchema)) },
          },
          description: 'Successful response User List',
        },
      },
      summary: 'Filter vendors based on provided parameters',
      tags: ['User'],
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
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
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
          order_by: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FilterVendorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/send-password-reminder',
    describeRoute({
      operationId: 'sendPasswordReminder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Reminder already sent, wait for a while before new request!',
        },
      },
      summary: "Sends password reset email to the user's registered email address",
      tags: ['User'],
    }),
    validator('json', Schema.toStandardSchemaV1(EmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tags',
    describeRoute({
      description: 'Returns all vendor tags for vendors filter',
      operationId: 'getAllVendorTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VendorTagSchema))),
            },
          },
          description: 'Successful response tag list',
        },
      },
      summary: 'Returns all vendor tags for vendors filter',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
