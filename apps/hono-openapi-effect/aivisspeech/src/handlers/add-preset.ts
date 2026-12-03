import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, PresetSchema } from '../components'

export const addPresetHandler = new Hono().post(
  '/add_preset',
  describeRoute({
    tags: ['プリセット'],
    summary: '新しいプリセットを追加する',
    description: '新しいプリセットを追加します。',
    operationId: 'add_preset',
    responses: {
      '200': {
        description: '追加したプリセットのプリセットID',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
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
    'json',
    Schema.toStandardSchemaV1(
      PresetSchema.annotate({
        description:
          '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
