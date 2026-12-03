import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const actionHandler = new Hono()
  .post(
    '/action/gravity',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/action/restartdns', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/logs', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/arp', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/network', (c) => { throw new Error('Not implemented') })
