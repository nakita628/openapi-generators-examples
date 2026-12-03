import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema } from '../components'

export const groupMembershipsListHandler = new Hono().post(
  '/groupMemberships.list',
  sValidator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        groupId: z
          .uuid()
          .meta({ description: 'Filter to memberships for a specific group.' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
