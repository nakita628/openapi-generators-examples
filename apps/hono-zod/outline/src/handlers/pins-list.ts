import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema } from '../components'

export const pinsListHandler = new Hono().post(
  '/pins.list',
  sValidator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        collectionId: z
          .uuid()
          .nullable()
          .meta({ description: 'The collection to list pins for. Omit to list home screen pins.' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
