import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreateConfigsNotificationEventRequestSchema,
  UpdateConfigsNotificationEventRequestSchema,
} from '../components'

export const configsHandler = new Hono()
  .get(
    '/configs/notifications/events',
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
    '/configs/notifications/events/:eventName',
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
    tbValidator('json', UpdateConfigsNotificationEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/notifications/events/:eventName',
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
    tbValidator('json', CreateConfigsNotificationEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/configs/notifications/events/:eventName',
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
  .get('/configs/publicKey', (c) => { throw new Error('Not implemented') })
