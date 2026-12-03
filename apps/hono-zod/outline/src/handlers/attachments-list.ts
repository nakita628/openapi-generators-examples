import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, SortingSchema } from '../components'

export const attachmentsListHandler = new Hono().post(
  '/attachments.list',
  sValidator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        documentId: z
          .uuid()
          .meta({ description: 'Filter to attachments associated with this document.' })
          .exactOptional(),
        userId: z
          .uuid()
          .meta({ description: 'Filter to attachments uploaded by this user.' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
