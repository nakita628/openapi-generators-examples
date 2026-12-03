import { Elysia, t } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { SettingModel } from './model'

export const setting = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/setting', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['設定'],
      summary: 'Setting Get',
      description: '設定ページを返します。',
      operationId: 'setting_get',
    },
  })
  .post('/setting', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingModel.setting_postBody,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['設定'],
      summary: 'Setting Post',
      description: '設定を更新します。',
      operationId: 'setting_post',
    },
  })
