import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const noticesHandler = new Hono()
  .get(
    '/notices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_hidden: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/notices/stats', (c) => { throw new Error('Not implemented') })
  .get('/notices/muted_checks', (c) => { throw new Error('Not implemented') })
  .delete('/notices/hidden', (c) => { throw new Error('Not implemented') })
  .post(
    '/notices/:notice_id/acknowledge',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ notice_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notices/:notice_id/mute',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ notice_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notices/:notice_id/hidden',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ notice_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
