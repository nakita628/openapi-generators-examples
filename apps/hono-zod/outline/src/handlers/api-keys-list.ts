import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, SortingSchema } from '../components'

export const apiKeysListHandler = new Hono().post(
  '/apiKeys.list',
  sValidator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        userId: z
          .uuid()
          .meta({ description: 'Filter to keys belonging to this user (admin only).' })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'Filter to keys whose name matches this search term.' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
