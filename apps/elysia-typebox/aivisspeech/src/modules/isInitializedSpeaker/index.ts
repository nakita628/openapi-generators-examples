import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { IsInitializedSpeakerModel } from './model'

export const isInitializedSpeaker = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/is_initialized_speaker', ({ query }) => { throw new Error('Not implemented') }, {
    query: IsInitializedSpeakerModel.is_initialized_speakerQuery,
    response: {
      200: IsInitializedSpeakerModel.is_initialized_speakerResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['音声合成モデル管理'],
      summary: '指定されたスタイル ID に紐づく音声合成モデルがロードされているかを確認する',
      description:
        '指定されたスタイル ID に紐づく音声合成モデルがロードされているかどうかを返します。',
      operationId: 'is_initialized_speaker',
    },
  })
