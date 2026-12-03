import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { QuotaConfigSchema } from '../components'

export const quotasHandler = new Hono()
  .get('/quotas', (c) => { throw new Error('Not implemented') })
  .put(
    '/quotas',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wait: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(QuotaConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
