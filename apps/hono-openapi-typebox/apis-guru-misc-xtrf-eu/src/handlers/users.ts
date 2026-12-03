import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  EntityWithNameDTOSchema,
  TimeZoneDTOSchema,
  UserDTOSchema,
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
      description: 'Returns list of simple users representations',
      operationId: 'getAllNamesWithIds_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/users/getAllNamesWithIds.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(EntityWithNameDTOSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of simple users representations',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    describeRoute({
      description: 'Returns currently signed in user details.',
      operationId: 'getMe',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/users/getMe.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(UserDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns currently signed in user details.',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/timeZone',
    describeRoute({
      description: 'Returns time zone preferred by user currently signed in.',
      operationId: 'getTimeZone',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/users/getTimeZone.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(TimeZoneDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns time zone preferred by user currently signed in.',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId',
    describeRoute({
      description: 'Returns user details.',
      operationId: 'getById_6',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/users/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(UserDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns user details.',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId',
    describeRoute({
      description: 'Updates an existing user.',
      operationId: 'update_3',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/users/update2.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(UserDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates an existing user.',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/customFields',
    describeRoute({
      description: 'Returns custom fields of a given user.',
      operationId: 'getCustomFields_4',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/users/getCustomFields.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given user.',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/customFields',
    describeRoute({
      description: 'Updates custom fields of a given user.',
      operationId: 'updateCustomFields_2',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/users/updateCustomFields.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates custom fields of a given user.',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomFieldsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/customFields/:customFieldKey',
    describeRoute({
      description: 'Returns custom field of a given user.',
      operationId: 'getCustomField_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/users/getCustomField.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom field of a given user.',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          customFieldKey: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/customFields/:customFieldKey',
    describeRoute({
      description: 'Updates given custom field of a given user.',
      operationId: 'updateCustomField_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/users/updateCustomField.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates given custom field of a given user.',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          customFieldKey: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomFieldDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/password',
    describeRoute({
      description: "Sets user's password to a new value.",
      operationId: 'changePassword',
      responses: { '204': { description: 'Success' } },
      summary: "Sets user's password to a new value.",
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          newPassword: Type.Optional(Type.String({ description: 'new password' })),
          oldPassword: Type.Optional(Type.String({ description: 'old password' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
