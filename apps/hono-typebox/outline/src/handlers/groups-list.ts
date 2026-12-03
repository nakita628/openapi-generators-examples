import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const groupsListHandler = new Hono().post(
  '/groups.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        userId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Filter to groups including a specific user',
          }),
        ),
        externalId: Type.Optional(
          Type.String({ format: 'uuid', description: 'Filter to groups matching an external ID' }),
        ),
        query: Type.Optional(
          Type.String({ format: 'uuid', description: 'Filter to groups matching a search query' }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
