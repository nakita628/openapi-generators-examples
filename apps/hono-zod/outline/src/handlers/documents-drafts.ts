import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, SortingSchema } from '../components'

export const documentsDraftsHandler = new Hono().post(
  '/documents.drafts',
  sValidator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        collectionId: z
          .uuid()
          .meta({ description: 'A collection to search within' })
          .exactOptional(),
        dateFilter: z
          .enum(['day', 'week', 'month', 'year'])
          .meta({
            description:
              'Any documents that have not been updated within the specified period will be filtered out',
            examples: ['month'],
          })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
