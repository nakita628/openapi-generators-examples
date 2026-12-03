import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CreateFineTuneRequestSchema } from '../components'

export const fineTunesHandler = new Hono()
  .get('/fine-tunes', (c) => { throw new Error('Not implemented') })
  .post(
    '/fine-tunes',
    sValidator('json', Schema.toStandardSchemaV1(CreateFineTuneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fine-tunes/:fine_tune_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fine_tune_id: Schema.String.annotate({
            jsonSchemaExamples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fine-tunes/:fine_tune_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fine_tune_id: Schema.String.annotate({
            jsonSchemaExamples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fine-tunes/:fine_tune_id/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fine_tune_id: Schema.String.annotate({
            jsonSchemaExamples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stream: Schema.String.check(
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
