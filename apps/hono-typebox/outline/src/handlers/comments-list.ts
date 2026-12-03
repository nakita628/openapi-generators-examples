import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const commentsListHandler = new Hono().post(
  '/comments.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        documentId: Type.Optional(
          Type.String({ format: 'uuid', description: 'Filter to a specific document' }),
        ),
        collectionId: Type.Optional(
          Type.String({ format: 'uuid', description: 'Filter to a specific collection' }),
        ),
        includeAnchorText: Type.Optional(
          Type.Boolean({
            description:
              'Include the document text that the comment is anchored to, if any, in the response.',
          }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
