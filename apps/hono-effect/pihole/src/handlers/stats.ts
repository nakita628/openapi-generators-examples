import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const statsHandler = new Hono()
  .get('/stats/summary', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/summary', (c) => { throw new Error('Not implemented') })
  .get('/stats/upstreams', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/upstreams', (c) => { throw new Error('Not implemented') })
  .get(
    '/stats/top_domains',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blocked: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stats/database/top_domains', (c) => { throw new Error('Not implemented') })
  .get('/stats/top_clients', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/top_clients', (c) => { throw new Error('Not implemented') })
  .get('/stats/query_types', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/query_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/stats/recent_blocked',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
