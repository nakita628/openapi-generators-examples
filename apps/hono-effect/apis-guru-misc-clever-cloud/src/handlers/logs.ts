import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const logsHandler = new Hono()
  .get('/logs/drains', (c) => { throw new Error('Not implemented') })
  .put(
    '/logs/drains/:drainId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ drainId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/logs-chunked/:appId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          download: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/logs-socket/:appId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
          deployment_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
          deployment_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/drains',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/logs/:appId/drains',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/drains/:idOrUrl',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/:appId/drains/:idOrUrl',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/sse',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
