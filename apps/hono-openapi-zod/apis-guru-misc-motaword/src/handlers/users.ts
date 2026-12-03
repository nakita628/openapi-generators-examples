import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(UserListSchema) } },
          description: 'User list',
        },
      },
      summary: 'Get a list of platform users',
      tags: ['User'],
    }),
    validator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
        user_type: z.enum(['vendor', 'all']).default('all').exactOptional(),
        search: z.string().exactOptional(),
        email: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Created user',
        },
      },
      summary: 'Create a new user',
      tags: ['User'],
    }),
    validator('query', z.object({ notify: z.stringbool().exactOptional() })),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/available-vendors',
    describeRoute({
      description: 'Get a list of vendors available for the criteria given',
      operationId: 'getAvailableVendors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserListSchema) } },
          description: 'User list',
        },
      },
      summary: 'Get a list of vendors available for the criteria given',
      tags: ['Vendor'],
    }),
    validator(
      'query',
      z.object({
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('user')),
          )
          .exactOptional(),
      }),
    ),
    validator('json', AvailableVendorsFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/filter',
    describeRoute({
      description: 'Get a list of vendors available for the criteria given',
      operationId: 'getFilteredVendors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserListSchema) } },
          description: 'Successful response User List',
        },
      },
      summary: 'Filter vendors based on provided parameters',
      tags: ['User'],
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    ),
    validator('json', FilterVendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/send-password-reminder',
    describeRoute({
      operationId: 'sendPasswordReminder',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Reminder already sent, wait for a while before new request!',
        },
      },
      summary: "Sends password reset email to the user's registered email address",
      tags: ['User'],
    }),
    validator('json', EmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tags',
    describeRoute({
      description: 'Returns all vendor tags for vendors filter',
      operationId: 'getAllVendorTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(VendorTagSchema)) } },
          description: 'Successful response tag list',
        },
      },
      summary: 'Returns all vendor tags for vendors filter',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
