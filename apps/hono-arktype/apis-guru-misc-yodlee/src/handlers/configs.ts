import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateConfigsNotificationEventRequestSchema,
  UpdateConfigsNotificationEventRequestSchema,
} from '../components'

export const configsHandler = new Hono()
  .get(
    '/configs/notifications/events',
    sValidator(
      'query',
      type({ 'eventName?': "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/configs/notifications/events/:eventName',
    sValidator('param', type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })),
    sValidator('json', UpdateConfigsNotificationEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/notifications/events/:eventName',
    sValidator('param', type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })),
    sValidator('json', CreateConfigsNotificationEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/configs/notifications/events/:eventName',
    sValidator('param', type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/configs/publicKey', (c) => { throw new Error('Not implemented') })
