import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema } from '../components'

export const notificationsListHandler = new Hono().post(
  '/notifications.list',
  sValidator(
    'json',
    type(PaginationSchema).and(
      type({
        'eventType?': type('string').describe('Filter to notifications of a specific event type.'),
        'archived?': type('boolean').describe(
          'When true, only archived notifications are returned.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
