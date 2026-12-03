import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const intermediatePathHandler = new Hono()
  .post(
    '/:intermediatePath/:authorizableId.ks.html',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ':operation': Schema.optionalKey(Schema.String),
          currentPassword: Schema.optionalKey(Schema.String),
          newPassword: Schema.optionalKey(Schema.String),
          rePassword: Schema.optionalKey(Schema.String),
          keyPassword: Schema.optionalKey(Schema.String),
          keyStorePass: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          newAlias: Schema.optionalKey(Schema.String),
          removeAlias: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cert-chain': Schema.optionalKey(Schema.instanceOf(File)),
          keyStore: Schema.optionalKey(Schema.instanceOf(File)),
          pk: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId.ks.json',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId/keystore/store.p12',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
