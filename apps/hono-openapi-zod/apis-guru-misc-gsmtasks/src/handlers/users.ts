import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json; version=2.4.13': { schema: resolver(PaginatedUserListSchema) },
            'application/xml; version=2.4.13': { schema: resolver(PaginatedUserListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator(
      'query',
      z.object({
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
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
            'application/json; version=2.4.13': { schema: resolver(UserSchema) },
            'application/xml; version=2.4.13': { schema: resolver(UserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    validator('json', AuthenticatedUserCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/',
    describeRoute({
      operationId: 'users_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(UserSchema) },
            'application/xml; version=2.4.13': { schema: resolver(UserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/',
    describeRoute({
      operationId: 'users_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(UserSchema) },
            'application/xml; version=2.4.13': { schema: resolver(UserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    validator('json', AuthenticatedUserUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/',
    describeRoute({
      operationId: 'users_destroy',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(UserSchema) },
            'application/xml; version=2.4.13': { schema: resolver(UserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id/',
    describeRoute({
      operationId: 'users_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(UserSchema) },
            'application/xml; version=2.4.13': { schema: resolver(UserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    validator('json', PatchedAuthenticatedUserUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/activate/',
    describeRoute({
      operationId: 'users_activate_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(UserSchema) },
            'application/xml; version=2.4.13': { schema: resolver(UserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    validator('json', UserActivationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/on_duty/',
    describeRoute({
      operationId: 'users_on_duty_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(UserSchema) },
            'application/xml; version=2.4.13': { schema: resolver(UserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/on_duty/',
    describeRoute({
      operationId: 'users_on_duty_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(UserSchema) },
            'application/xml; version=2.4.13': { schema: resolver(UserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    validator('json', OnDutySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/on_duty/',
    describeRoute({
      operationId: 'users_on_duty_destroy',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(UserSchema) },
            'application/xml; version=2.4.13': { schema: resolver(UserSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
