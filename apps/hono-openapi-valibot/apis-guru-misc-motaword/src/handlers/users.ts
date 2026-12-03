import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
        user_type: v.optional(v.picklist(['vendor', 'all']), 'all'),
        search: v.optional(v.string()),
        email: v.optional(v.string()),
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
      v.partial(
        v.object({
          notify: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          'with[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('user')),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          order_by: v.string(),
          order: v.string(),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(VendorTagSchema)) } },
          description: 'Successful response tag list',
        },
      },
      summary: 'Returns all vendor tags for vendors filter',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
