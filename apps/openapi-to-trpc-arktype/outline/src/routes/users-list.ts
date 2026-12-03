import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaginationSchema,
  PolicySchema,
  SortingSchema,
  UserFilterSchema,
  UserRoleSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersListRouter = t.router({
  postUsersList: t.procedure
    .input(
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
    )
    .output(
      type({
        'data?': type(UserSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
