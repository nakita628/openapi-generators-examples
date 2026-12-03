import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ScriptInstanceCustomUserDataSchema, ScriptInstanceDetailsSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts/instances',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances',
    sValidator('json', Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/instances/:instanceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/instances/:instanceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId/data',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ScriptInstanceCustomUserDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/disable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/enable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scripts/inventory', (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/inventory/parsed',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/inventory/parsed/:scriptId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
