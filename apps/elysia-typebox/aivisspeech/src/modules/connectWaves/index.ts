import { Elysia, t } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { ConnectWavesModel } from './model'

export const connectWaves = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .post('/connect_waves', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConnectWavesModel.connect_wavesBody,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成'],
      summary: 'Base64 エンコードされた複数の WAV データを一つに結合する',
      description: 'Base64 エンコードされた WAV データを一つに結合し、WAV ファイルで返します。',
      operationId: 'connect_waves',
    },
  })
