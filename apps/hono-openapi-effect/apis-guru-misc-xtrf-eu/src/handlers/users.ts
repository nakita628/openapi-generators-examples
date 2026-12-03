import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  EntityWithNameDTOSchema,
  TimeZoneDTOSchema,
  UserDTOSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EntityWithNameDTOSchema))),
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
              schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(TimeZoneDTOSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserDTOSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CustomFieldsDTOSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(CustomFieldsDTOSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CustomFieldsDTOSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CustomFieldDTOSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          customFieldKey: Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(CustomFieldDTOSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          customFieldKey: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CustomFieldDTOSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newPassword: Schema.optionalKey(Schema.String.annotate({ description: 'new password' })),
          oldPassword: Schema.optionalKey(Schema.String.annotate({ description: 'old password' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
