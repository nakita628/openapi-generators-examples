import { Elysia, t } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { InitializeSpeakerModel } from './model'

export const initializeSpeaker = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .post('/initialize_speaker', ({ query }) => { throw new Error('Not implemented') }, {
    query: InitializeSpeakerModel.initialize_speakerQuery,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成モデル管理'],
      summary: '指定されたスタイル ID に紐づく音声合成モデルをロードする',
      description:
        '指定されたスタイル ID に紐づく音声合成モデルをロードします。<br>\n実行しなくても他の API は利用できますが、音声合成の初回実行時に時間がかかることがあります。',
      operationId: 'initialize_speaker',
    },
  })
