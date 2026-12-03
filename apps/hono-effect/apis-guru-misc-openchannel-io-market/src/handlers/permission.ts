import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const permissionHandler = new Hono()
  .get(
    '/permission/apps/:appId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permission/apps/:appId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          date: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission/apps/:appId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
