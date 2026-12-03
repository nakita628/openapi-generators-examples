import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, SortingSchema, UserFilterSchema, UserRoleSchema } from '../components'

export const usersListHandler = new Hono().post(
  '/users.list',
  sValidator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        query: z
          .string()
          .meta({ examples: ['jane'] })
          .exactOptional(),
        filters: z
          .array(UserFilterSchema)
          .meta({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
          })
          .exactOptional(),
        emails: z
          .array(z.string())
          .meta({
            description:
              'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
            examples: [['jane.crandall@mail.com', 'prudence.crandall@mail.com']],
            deprecated: true,
          })
          .exactOptional(),
        filter: z
          .enum(['all', 'invited', 'active', 'suspended'])
          .meta({
            description:
              'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
            deprecated: true,
          })
          .exactOptional(),
        role: UserRoleSchema.meta({
          description:
            'The role to filter by. Deprecated – prefer the `filters` parameter with a `role` field.',
          deprecated: true,
        }).exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
