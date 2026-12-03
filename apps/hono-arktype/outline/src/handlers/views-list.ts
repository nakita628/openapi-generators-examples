import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema } from '../components'

export const viewsListHandler = new Hono().post(
  '/views.list',
  sValidator(
    'json',
    type(PaginationSchema).and(
      type({
        documentId: type('string.uuid').describe('The document ID to retrieve views for'),
        'includeSuspended?': type('boolean').describe(
          'Whether to include views from suspended users',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
