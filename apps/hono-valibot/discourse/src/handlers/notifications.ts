import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  sValidator(
    'json',
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('(optional) Leave off to mark all notifications as\nread'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
