import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const snapshotsHandler = new Hono()
  .put(
    '/snapshots/uploads/:session-id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'session-id': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/uploads/:session-id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'session-id': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/uploads/:session-id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'session-id': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:project-id/:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-id': Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          language: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:project-id/:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-id': Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          language: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
