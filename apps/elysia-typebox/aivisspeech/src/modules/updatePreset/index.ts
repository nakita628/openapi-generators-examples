import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  PresetSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { UpdatePresetModel } from './model'

export const updatePreset = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    Preset: PresetSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/update_preset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Preset',
    response: { 200: UpdatePresetModel.update_presetResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['プリセット'],
      summary: '既存のプリセットを更新する',
      description: '既存のプリセットを更新します。',
      operationId: 'update_preset',
    },
  })
