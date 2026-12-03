import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  PresetSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { AddPresetModel } from './model'

export const addPreset = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    Preset: PresetSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/add_preset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Preset',
    response: { 200: AddPresetModel.add_presetResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['プリセット'],
      summary: '新しいプリセットを追加する',
      description: '新しいプリセットを追加します。',
      operationId: 'add_preset',
    },
  })
