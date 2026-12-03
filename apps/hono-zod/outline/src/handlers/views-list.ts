import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema } from '../components'

export const viewsListHandler = new Hono().post(
  '/views.list',
  sValidator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        documentId: z.uuid().meta({ description: 'The document ID to retrieve views for' }),
        includeSuspended: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to include views from suspended users' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
