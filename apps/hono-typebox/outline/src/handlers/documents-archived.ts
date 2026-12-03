import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const documentsArchivedHandler = new Hono().post(
  '/documents.archived',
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
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
