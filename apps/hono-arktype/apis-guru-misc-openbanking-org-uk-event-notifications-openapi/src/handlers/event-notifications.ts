import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventNotificationsHandler = new Hono().post(
  '/event-notifications',
  sValidator(
    'header',
    type({ 'x-fapi-financial-id': 'string', 'x-fapi-interaction-id?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
