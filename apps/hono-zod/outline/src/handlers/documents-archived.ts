import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, SortingSchema } from '../components'

export const documentsArchivedHandler = new Hono().post(
  '/documents.archived',
  sValidator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        collectionId: z
          .uuid()
          .meta({ description: 'Optionally filter to a specific collection' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
