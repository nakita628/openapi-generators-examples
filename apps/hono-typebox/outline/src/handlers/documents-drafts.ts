import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const documentsDraftsHandler = new Hono().post(
  '/documents.drafts',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        collectionId: Type.Optional(
          Type.String({ format: 'uuid', description: 'A collection to search within' }),
        ),
        dateFilter: Type.Optional(
          Type.Union(
            [
              Type.Literal('day'),
              Type.Literal('week'),
              Type.Literal('month'),
              Type.Literal('year'),
            ],
            {
              description:
                'Any documents that have not been updated within the specified period will be filtered out',
              examples: ['month'],
            },
          ),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
