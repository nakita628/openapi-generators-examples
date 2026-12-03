import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema } from '../components'

export const documentsViewedHandler = new Hono().post(
  '/documents.viewed',
  sValidator(
    'json',
    type(PaginationSchema).and(
      type({
        'sort?': type("'updatedAt' | 'createdAt'").describe(
          'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
        ),
        'direction?': "'ASC' | 'DESC'",
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
