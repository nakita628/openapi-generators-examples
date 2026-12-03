import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const packagesHandler = new Hono()
  .get('/Packages', (c) => { throw new Error('Not implemented') })
  .get(
    '/Packages/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ assemblyGuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Packages/Installed/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assemblyGuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          version: Schema.optionalKey(Schema.String),
          repositoryUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Packages/Installing/:packageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ packageId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
