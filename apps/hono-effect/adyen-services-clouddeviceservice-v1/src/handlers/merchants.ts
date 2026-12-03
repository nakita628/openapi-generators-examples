import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const merchantsHandler = new Hono()
  .get(
    '/merchants/:merchantAccount/connectedDevices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ merchantAccount: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ store: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/async',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantAccount: Schema.String, deviceId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantAccount/devices/:deviceId/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantAccount: Schema.String, deviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/sync',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantAccount: Schema.String, deviceId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
