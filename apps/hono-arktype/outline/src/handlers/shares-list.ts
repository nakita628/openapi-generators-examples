import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const sharesListHandler = new Hono().post(
  '/shares.list',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'query?': type('string').describe('Filter to shared documents matching a search query'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
