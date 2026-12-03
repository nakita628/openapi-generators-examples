import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CobrandLoginRequestSchema,
  CreateCobrandNotificationEventRequestSchema,
  UpdateCobrandNotificationEventRequestSchema,
} from '../components'

export const cobrandHandler = new Hono()
  .get(
    '/cobrand/config/notifications/events',
    tbValidator(
      'query',
      Type.Object({
        eventName: Type.Optional(
          Type.Union([
            Type.Literal('REFRESH'),
            Type.Literal('DATA_UPDATES'),
            Type.Literal('AUTO_REFRESH_UPDATES'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cobrand/config/notifications/events/:eventName',
    tbValidator(
      'param',
      Type.Object({
        eventName: Type.Union([
          Type.Literal('REFRESH'),
          Type.Literal('DATA_UPDATES'),
          Type.Literal('AUTO_REFRESH_UPDATES'),
        ]),
      }),
    ),
    tbValidator('json', UpdateCobrandNotificationEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cobrand/config/notifications/events/:eventName',
    tbValidator(
      'param',
      Type.Object({
        eventName: Type.Union([
          Type.Literal('REFRESH'),
          Type.Literal('DATA_UPDATES'),
          Type.Literal('AUTO_REFRESH_UPDATES'),
        ]),
      }),
    ),
    tbValidator('json', CreateCobrandNotificationEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cobrand/config/notifications/events/:eventName',
    tbValidator(
      'param',
      Type.Object({
        eventName: Type.Union([
          Type.Literal('REFRESH'),
          Type.Literal('DATA_UPDATES'),
          Type.Literal('AUTO_REFRESH_UPDATES'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cobrand/login', tbValidator('json', CobrandLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/cobrand/logout', (c) => { throw new Error('Not implemented') })
  .get('/cobrand/publicKey', (c) => { throw new Error('Not implemented') })
