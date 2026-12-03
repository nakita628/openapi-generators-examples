import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.array(EntityWithNameDTOSchema)),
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
              schema: resolver(UserDTOSchema),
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
              schema: resolver(TimeZoneDTOSchema),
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
              schema: resolver(UserDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns user details.',
      tags: ['Users'],
    }),
    validator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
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
              schema: resolver(UserDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates an existing user.',
      tags: ['Users'],
    }),
    validator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', UserDTOSchema),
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
              schema: resolver(CustomFieldsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given user.',
      tags: ['Users'],
    }),
    validator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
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
              schema: resolver(CustomFieldsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates custom fields of a given user.',
      tags: ['Users'],
    }),
    validator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', CustomFieldsDTOSchema),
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
              schema: resolver(CustomFieldDTOSchema),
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
      z.object({ userId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }),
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
              schema: resolver(CustomFieldDTOSchema),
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
      z.object({ userId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }),
    ),
    validator('json', CustomFieldDTOSchema),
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
    validator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'form',
      z.object({
        newPassword: z.string().meta({ description: 'new password' }).exactOptional(),
        oldPassword: z.string().meta({ description: 'old password' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
