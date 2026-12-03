import { Elysia } from 'elysia'
import {
  AccentPhraseSchema,
  AudioQuerySchema,
  HTTPValidationErrorSchema,
  MoraSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { AudioQueryFromPresetModel } from './model'

export const audioQueryFromPreset = new Elysia()
  .model({
    AccentPhrase: AccentPhraseSchema,
    AudioQuery: AudioQuerySchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Mora: MoraSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/audio_query_from_preset', ({ query }) => { throw new Error('Not implemented') }, {
    query: AudioQueryFromPresetModel.audio_query_from_presetQuery,
    response: { 200: 'AudioQuery', 422: 'HTTPValidationError' },
    detail: {
      tags: ['クエリ作成'],
      summary: '音声合成用のクエリをプリセットを用いて作成する',
      description:
        '音声合成用のクエリの初期値を得ます。ここで得られたクエリはそのまま音声合成に利用できます。<br>\n各値の意味は `Schemas` を参照してください。\n\nAivisSpeech Engine では英単語は常に自動的に自然なカタカナ読みに変換されて読み上げられる仕様のため、enable_katakana_english は指定不要です（常に無視されます）。',
      operationId: 'audio_query_from_preset',
    },
  })
