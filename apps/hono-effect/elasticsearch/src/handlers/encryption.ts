import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { TypesDurationSchema } from '../components'

export const encryptionHandler = new Hono().post(
  '/_encryption/_reset',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accept_data_loss: Schema.String.check(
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
        master_timeout: TypesDurationSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('30s')),
        ),
        timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
