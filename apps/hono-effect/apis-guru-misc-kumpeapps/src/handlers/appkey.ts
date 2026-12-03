import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const appkeyHandler = new Hono()
  .put(
    '/appkey',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ app_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appkey',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          supportsYubikey: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appkey',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_key: Schema.String, comments: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
