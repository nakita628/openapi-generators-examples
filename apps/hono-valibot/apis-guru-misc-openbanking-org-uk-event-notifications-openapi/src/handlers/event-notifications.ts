import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eventNotificationsHandler = new Hono().post(
  '/event-notifications',
  sValidator(
    'header',
    v.object({
      'x-fapi-financial-id': v.string(),
      'x-fapi-interaction-id': v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
