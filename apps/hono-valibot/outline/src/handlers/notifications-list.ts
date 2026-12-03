import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaginationSchema } from '../components'

export const notificationsListHandler = new Hono().post(
  '/notifications.list',
  sValidator(
    'json',
    v.intersect([
      PaginationSchema,
      v.partial(
        v.object({
          eventType: v.pipe(
            v.string(),
            v.description('Filter to notifications of a specific event type.'),
          ),
          archived: v.pipe(
            v.boolean(),
            v.description('When true, only archived notifications are returned.'),
          ),
        }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
