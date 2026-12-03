import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { DBRPUpdateSchema, DBRPCreateSchema } from '../components'

export const dbrpsHandler = new Hono()
  .get(
    '/dbrps',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          bucketID: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          db: Schema.optionalKey(Schema.String),
          rp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbrps',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DBRPCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbrps/:dbrpID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dbrpID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbrps/:dbrpID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dbrpID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dbrps/:dbrpID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dbrpID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DBRPUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
