import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const revisionsListHandler = new Hono().post(
  '/revisions.list',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'documentId?': type('string.uuid').describe('The document ID to retrieve revisions for'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
