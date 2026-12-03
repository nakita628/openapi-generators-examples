import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventNotificationsHandler = new Hono().post(
  '/event-notifications',
  sValidator(
    'header',
    z.object({
      'x-fapi-financial-id': z.string(),
      'x-fapi-interaction-id': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
