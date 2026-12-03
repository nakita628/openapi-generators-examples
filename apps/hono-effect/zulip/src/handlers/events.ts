import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue_id: Schema.String,
          last_event_id: Schema.optionalKey(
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
          dont_block: Schema.String.check(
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
  .delete(
    '/events',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue_id: Schema.String.annotate({
            description:
              'The ID of an event queue that was previously registered via\n`POST /api/v1/register` (see [Register a queue](/api/register-queue)).\n',
            jsonSchemaExamples: ['fb67bf8a-c031-47cc-84cf-ed80accacda8'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
