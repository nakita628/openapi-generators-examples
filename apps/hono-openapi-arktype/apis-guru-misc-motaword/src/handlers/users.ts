import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user_type?': "'vendor' | 'all'",
        'search?': 'string',
        'email?': 'string',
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
    validator(
      'query',
      type({
        'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
      type({
        'with[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'user'[]"),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_by?': 'string',
        'order?': 'string',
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
          content: { 'application/json': { schema: resolver(type(VendorTagSchema).array()) } },
          description: 'Successful response tag list',
        },
      },
      summary: 'Returns all vendor tags for vendors filter',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
