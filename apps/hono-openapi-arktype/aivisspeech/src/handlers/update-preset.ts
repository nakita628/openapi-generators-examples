import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(type('number.integer')) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator(
    'json',
    PresetSchema.describe(
      '更新するプリセット。プリセットIDが更新対象と一致している必要があります。',
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
