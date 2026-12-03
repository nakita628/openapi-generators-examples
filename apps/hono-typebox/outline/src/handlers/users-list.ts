import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema, UserFilterSchema, UserRoleSchema } from '../components'

export const usersListHandler = new Hono().post(
  '/users.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['jane'] })),
        filters: Type.Optional(
          Type.Array(UserFilterSchema, {
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
          }),
        ),
        emails: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
            examples: [['jane.crandall@mail.com', 'prudence.crandall@mail.com']],
            deprecated: true,
          }),
        ),
        filter: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('invited'),
              Type.Literal('active'),
              Type.Literal('suspended'),
            ],
            {
              description:
                'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
              deprecated: true,
            },
          ),
        ),
        role: Type.Optional(UserRoleSchema),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
