import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  SortingSchema,
  UserFilterSchema,
  UserSchema,
  UserRoleSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const usersListHandler = new Hono().post(
  '/users.list',
  describeRoute({
    tags: ['Users'],
    summary: 'List all users',
    description: 'List and filter all the users in the workspace',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(UserSchema).array(),
                'policies?': type(PolicySchema).array(),
                'pagination?': PaginationSchema,
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'usersList',
  }),
  validator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'query?': 'string',
        'filters?': type(UserFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
          ),
        'emails?': type('string[]').describe(
          'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
        ),
        'filter?': type("'all' | 'invited' | 'active' | 'suspended'").describe(
          'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
        ),
        'role?': UserRoleSchema.describe(
          'The role to filter by. Deprecated – prefer the `filters` parameter with a `role` field.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
