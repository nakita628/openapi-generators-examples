import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const telephonyHandler = new Hono()
  .get('/telephony/deviceInfos', (c) => { throw new Error('Not implemented') })
  .get('/telephony/telephonyConversationId', (c) => { throw new Error('Not implemented') })
  .get(
    '/telephony/:telephonyConversationId/journal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          telephonyConversationId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          numberOfEntries: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          direction: Schema.Literals(['AFTER', 'BEFORE', 'BOTH']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('AFTER')),
          ),
          journalFilter: Schema.Literals([
            'ALL',
            'MISSED',
            'DIALED',
            'RECEIVED',
            'DIVERTED',
            'VOICEMAILS',
            'UNHERAD_VOICEMAILS',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
