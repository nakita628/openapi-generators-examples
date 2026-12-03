import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const webhookSubscriptionsListHandler = new Hono().post(
  '/webhookSubscriptions.list',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'query?': type('string').describe('Search query to filter webhook subscriptions by name.'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
