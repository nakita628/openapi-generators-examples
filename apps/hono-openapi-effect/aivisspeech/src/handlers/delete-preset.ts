import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { HTTPValidationErrorSchema } from '../components'

export const deletePresetHandler = new Hono().post(
  '/delete_preset',
  describeRoute({
    tags: ['プリセット'],
    summary: '既存のプリセットを削除する',
    description: '既存のプリセットを削除します。',
    operationId: 'delete_preset',
    responses: {
      '204': { description: 'Successful Response' },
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
        id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: '削除するプリセットのプリセットID' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
