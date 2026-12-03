import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.Literal('read') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['subscribe', 'unsubscribe']),
          id: Schema.optionalKey(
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
          target_url: Schema.optionalKey(Schema.String),
          event_type: Schema.optionalKey(Schema.Literals(['all', 'sms_mo', 'dlr', 'voice_status'])),
          request_method: Schema.Literals(['POST', 'JSON', 'GET']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('POST')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
