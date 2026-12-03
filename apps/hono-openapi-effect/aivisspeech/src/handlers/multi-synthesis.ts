import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AudioQuerySchema } from '../components'

export const multiSynthesisHandler = new Hono().post(
  '/multi_synthesis',
  describeRoute({
    tags: ['音声合成'],
    summary: '複数まとめて音声合成する',
    operationId: 'multi_synthesis',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/zip': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
      },
      '422': { description: 'クエリが空またはサンプリングレートが不一致' },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        speaker: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        enable_interrogative_upspeak: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          }),
        core_version: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          }),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(Schema.Array(AudioQuerySchema))),
  (c) => { throw new Error('Not implemented') },
)
