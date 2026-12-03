import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const revisionsListHandler = new Hono().post(
  '/revisions.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        documentId: Type.Optional(
          Type.String({ format: 'uuid', description: 'The document ID to retrieve revisions for' }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
