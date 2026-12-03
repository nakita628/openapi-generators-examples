import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const apiKeysListHandler = new Hono().post(
  '/apiKeys.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        userId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Filter to keys belonging to this user (admin only).',
          }),
        ),
        query: Type.Optional(
          Type.String({ description: 'Filter to keys whose name matches this search term.' }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
