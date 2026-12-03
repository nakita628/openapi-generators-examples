import { Elysia, t } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { DeletePresetModel } from './model'

export const deletePreset = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .post('/delete_preset', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeletePresetModel.delete_presetQuery,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['プリセット'],
      summary: '既存のプリセットを削除する',
      description: '既存のプリセットを削除します。',
      operationId: 'delete_preset',
    },
  })
