import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CorporateAccountSchema,
  PermissionListSchema,
  UserGroupSchema,
  UserGroupListSchema,
  UserListSchema,
} from '../components'

export const corporatesHandler = new Hono()
  .get(
    '/corporates/all',
    describeRoute({
      description: 'Get a list of corporate accounts',
      operationId: 'getCorporatesList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(CorporateAccountSchema).array()) },
          },
          description: 'Corporate account list',
        },
      },
      summary: 'Get a list of corporate accounts',
      tags: ['Corporate'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId',
    describeRoute({
      description: 'Get details of this corporate account',
      operationId: 'getCorporateById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CorporateAccountSchema) } },
          description: 'Corporate account details',
        },
      },
      summary: 'Get details of this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      type({
        corporateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/permissions',
    describeRoute({
      description:
        'Get a list of available permissions for this corporate account. They are used when assigning permissions to corporate users.',
      operationId: 'getAvailableCorporatePermissionsById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionListSchema) } },
          description: 'List of permission strings',
        },
      },
      summary:
        'Get a list of available permissions for this corporate account. They are used when assigning permissions to corporate users.',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      type({
        corporateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/user-groups',
    describeRoute({
      description: 'Get a list of user groups for this corporate account',
      operationId: 'getCorporateUserGroupsById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserGroupListSchema) } },
          description: 'User group list',
        },
      },
      summary: 'Get a list of user groups for this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      type({
        corporateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporates/:corporateId/user-groups',
    describeRoute({
      description: 'Create or update a corporate user group for this corporate account',
      operationId: 'saveCorporateUserGroupById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserGroupSchema) } },
          description: 'User group list',
        },
      },
      summary: 'Create or update a corporate user group for this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      type({
        corporateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', UserGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/users',
    describeRoute({
      description: 'Get a list of users for this corporate account',
      operationId: 'getCorporateUsersById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserListSchema) } },
          description: 'User list',
        },
      },
      summary: 'Get a list of users for this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      type({
        corporateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
