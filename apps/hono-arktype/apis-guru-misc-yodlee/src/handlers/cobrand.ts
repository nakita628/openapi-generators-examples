import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CobrandLoginRequestSchema,
  CreateCobrandNotificationEventRequestSchema,
  UpdateCobrandNotificationEventRequestSchema,
} from '../components'

export const cobrandHandler = new Hono()
  .get(
    '/cobrand/config/notifications/events',
    sValidator(
      'query',
      type({ 'eventName?': "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cobrand/config/notifications/events/:eventName',
    sValidator('param', type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })),
    sValidator('json', UpdateCobrandNotificationEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cobrand/config/notifications/events/:eventName',
    sValidator('param', type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })),
    sValidator('json', CreateCobrandNotificationEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cobrand/config/notifications/events/:eventName',
    sValidator('param', type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cobrand/login', sValidator('json', CobrandLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/cobrand/logout', (c) => { throw new Error('Not implemented') })
  .get('/cobrand/publicKey', (c) => { throw new Error('Not implemented') })
