import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const proxyHandler = new Hono()
  .get(
    '/proxy',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proxy',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/proxy',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proxy',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
