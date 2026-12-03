import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const webhookSubscriptionsListHandler = new Hono().post(
  '/webhookSubscriptions.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        query: Type.Optional(
          Type.String({ description: 'Search query to filter webhook subscriptions by name.' }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
