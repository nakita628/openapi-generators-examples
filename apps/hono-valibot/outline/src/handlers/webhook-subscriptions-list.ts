import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaginationSchema, SortingSchema } from '../components'

export const webhookSubscriptionsListHandler = new Hono().post(
  '/webhookSubscriptions.list',
  sValidator(
    'json',
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          query: v.pipe(
            v.string(),
            v.description('Search query to filter webhook subscriptions by name.'),
          ),
        }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
