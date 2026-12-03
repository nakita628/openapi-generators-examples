import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema, UserFilterSchema, UserRoleSchema } from '../components'

export const usersListHandler = new Hono().post(
  '/users.list',
  sValidator(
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
