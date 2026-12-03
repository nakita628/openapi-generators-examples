import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  NotificationSeveritySchema,
  NotificationSendOptionsSchema,
  UpdateNotificationsRequestSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          orderField: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'One or more "field,direction" pairs, given as a single string or an array of strings.',
            ),
          ),
          topic: v.string(),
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
  .post('/notifications', sValidator('json', NotificationSendOptionsSchema), (c) => { throw new Error('Not implemented') })
  .post('/notifications/update', sValidator('json', UpdateNotificationsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/notifications/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
