import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
      description: 'Get a list of platform users',
      operationId: 'getUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserListSchema)) } },
          description: 'User list',
        },
      },
      summary: 'Get a list of platform users',
      tags: ['User'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          user_type: Type.Optional(
            Type.Union([Type.Literal('vendor'), Type.Literal('all')], { default: 'all' }),
          ),
          search: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Created user',
        },
      },
      summary: 'Create a new user',
      tags: ['User'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          notify: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/available-vendors',
    describeRoute({
      description: 'Get a list of vendors available for the criteria given',
      operationId: 'getAvailableVendors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserListSchema)) } },
          description: 'User list',
        },
      },
      summary: 'Get a list of vendors available for the criteria given',
      tags: ['Vendor'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'with[]': Type.Optional(Type.Array(Type.Literal('user'))) }),
      ),
    ),
    validator('json', toStandardSchemaV1(AvailableVendorsFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/filter',
    describeRoute({
      description: 'Get a list of vendors available for the criteria given',
      operationId: 'getFilteredVendors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserListSchema)) } },
          description: 'Successful response User List',
        },
      },
      summary: 'Filter vendors based on provided parameters',
      tags: ['User'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          per_page: Type.Optional(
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
          order_by: Type.Optional(Type.String()),
          order: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FilterVendorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/send-password-reminder',
    describeRoute({
      operationId: 'sendPasswordReminder',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Reminder already sent, wait for a while before new request!',
        },
      },
      summary: "Sends password reset email to the user's registered email address",
      tags: ['User'],
    }),
    validator('json', toStandardSchemaV1(EmailSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(VendorTagSchema))),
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
