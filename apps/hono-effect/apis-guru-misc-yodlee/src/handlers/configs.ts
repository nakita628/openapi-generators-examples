import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreateConfigsNotificationEventRequestSchema,
  UpdateConfigsNotificationEventRequestSchema,
} from '../components'

export const configsHandler = new Hono()
  .get(
    '/configs/notifications/events',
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
    '/configs/notifications/events/:eventName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateConfigsNotificationEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/notifications/events/:eventName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateConfigsNotificationEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/configs/notifications/events/:eventName',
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
  .get('/configs/publicKey', (c) => { throw new Error('Not implemented') })
