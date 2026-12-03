import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { FrameAudioQuerySchema, HTTPValidationErrorSchema } from '../components'

export const frameSynthesisHandler = new Hono().post(
  '/frame_synthesis',
  describeRoute({
    tags: ['音声合成'],
    summary:
      'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
    operationId: 'frame_synthesis',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'audio/wav': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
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
        core_version: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          }),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(FrameAudioQuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
