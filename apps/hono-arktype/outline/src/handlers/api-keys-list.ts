import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const apiKeysListHandler = new Hono().post(
  '/apiKeys.list',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'userId?': type('string.uuid').describe(
          'Filter to keys belonging to this user (admin only).',
        ),
        'query?': type('string').describe('Filter to keys whose name matches this search term.'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
