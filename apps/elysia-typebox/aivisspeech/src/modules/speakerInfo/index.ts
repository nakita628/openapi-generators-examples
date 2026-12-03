import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  SpeakerInfoSchema,
  StyleInfoSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SpeakerInfoModel } from './model'

export const speakerInfo = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    SpeakerInfo: SpeakerInfoSchema,
    StyleInfo: StyleInfoSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/speaker_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpeakerInfoModel.speaker_infoQuery,
    response: { 200: 'SpeakerInfo', 422: 'HTTPValidationError' },
    detail: {
      tags: ['話者情報'],
      summary: 'UUID で指定された話者の情報を取得する',
      description:
        'UUID で指定された話者の情報を返します。\n画像や音声は resource_format で指定した形式で返されます。',
      operationId: 'speaker_info',
    },
  })
