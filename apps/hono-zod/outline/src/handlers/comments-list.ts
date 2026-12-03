import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, SortingSchema } from '../components'

export const commentsListHandler = new Hono().post(
  '/comments.list',
  sValidator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        documentId: z.uuid().meta({ description: 'Filter to a specific document' }).exactOptional(),
        collectionId: z
          .uuid()
          .meta({ description: 'Filter to a specific collection' })
          .exactOptional(),
        includeAnchorText: z
          .boolean()
          .meta({
            description:
              'Include the document text that the comment is anchored to, if any, in the response.',
          })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
