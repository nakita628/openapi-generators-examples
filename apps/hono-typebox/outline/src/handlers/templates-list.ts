import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const templatesListHandler = new Hono().post(
  '/templates.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        collectionId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Optionally filter to a specific collection',
          }),
        ),
        query: Type.Optional(
          Type.String({ description: 'Search query to filter templates by title' }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
