import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const templatesListHandler = new Hono().post(
  '/templates.list',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'collectionId?': type('string.uuid').describe('Optionally filter to a specific collection'),
        'query?': type('string').describe('Search query to filter templates by title'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
