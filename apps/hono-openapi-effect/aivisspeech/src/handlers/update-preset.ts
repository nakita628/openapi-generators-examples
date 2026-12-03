import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, PresetSchema } from '../components'

export const updatePresetHandler = new Hono().post(
  '/update_preset',
  describeRoute({
    tags: ['プリセット'],
    summary: '既存のプリセットを更新する',
    description: '既存のプリセットを更新します。',
    operationId: 'update_preset',
    responses: {
      '200': {
        description: '更新したプリセットのプリセットID',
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
        description: '更新するプリセット。プリセットIDが更新対象と一致している必要があります。',
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
