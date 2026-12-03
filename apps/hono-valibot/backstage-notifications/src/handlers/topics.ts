import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NotificationSeveritySchema } from '../components'

export const topicsHandler = new Hono().get(
  '/topics',
  sValidator(
    'query',
    v.partial(
      v.object({
        search: v.string(),
        read: v.picklist(['true', 'false']),
        saved: v.picklist(['true', 'false']),
        createdAfter: v.string(),
        minimumSeverity: NotificationSeveritySchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
