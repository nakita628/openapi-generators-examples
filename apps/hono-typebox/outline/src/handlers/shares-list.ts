import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const sharesListHandler = new Hono().post(
  '/shares.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        query: Type.Optional(
          Type.String({ description: 'Filter to shared documents matching a search query' }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
