import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, SortingSchema } from '../components'

export const groupsListHandler = new Hono().post(
  '/groups.list',
  sValidator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        userId: z
          .uuid()
          .meta({ description: 'Filter to groups including a specific user' })
          .exactOptional(),
        externalId: z
          .uuid()
          .meta({ description: 'Filter to groups matching an external ID' })
          .exactOptional(),
        query: z
          .uuid()
          .meta({ description: 'Filter to groups matching a search query' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
