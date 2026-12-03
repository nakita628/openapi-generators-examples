import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.optionalKey(
            Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cobrand/config/notifications/events/:eventName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCobrandNotificationEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cobrand/config/notifications/events/:eventName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateCobrandNotificationEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cobrand/config/notifications/events/:eventName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cobrand/login',
    sValidator('json', Schema.toStandardSchemaV1(CobrandLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cobrand/logout', (c) => { throw new Error('Not implemented') })
  .get('/cobrand/publicKey', (c) => { throw new Error('Not implemented') })
