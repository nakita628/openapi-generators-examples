import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { AccentPhraseSchema, HTTPValidationErrorSchema } from '../components'

export const moraDataHandler = new Hono().post(
  '/mora_data',
  describeRoute({
    tags: ['クエリ編集'],
    summary:
      'アクセント句から音高・音素長を得る (AivisSpeech Engine では常にダミーの値が返されます)',
    operationId: 'mora_data',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema))),
          },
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
  validator('json', Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema))),
  (c) => { throw new Error('Not implemented') },
)
