import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v3Handler = new Hono()
  .get(
    '/v3/logs/:appId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/drains',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/logs/:appId/drains',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/drains/:idOrUrl',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/logs/:appId/drains/:idOrUrl',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-chunked',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-socket',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
