import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema } from '../components'

export const reactionsListHandler = new Hono().post(
  '/reactions.list',
  sValidator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        commentId: z
          .uuid()
          .meta({ description: 'Identifier for the comment to list reactions for.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
