import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ImageUrlSchema } from '../components'

export const describeHandler = new Hono().post(
  '/describe',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxCandidates: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('en')),
        ),
        descriptionExclude: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['Celebrities', 'Landmarks']))),
          ),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
