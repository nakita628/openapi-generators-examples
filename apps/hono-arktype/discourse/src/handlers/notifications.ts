import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  sValidator(
    'json',
    type({
      'id?': type('number.integer').describe(
        '(optional) Leave off to mark all notifications as\nread',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
