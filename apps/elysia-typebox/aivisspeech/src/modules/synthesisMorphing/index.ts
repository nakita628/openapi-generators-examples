import { Elysia, t } from 'elysia'
import {
  AccentPhraseSchema,
  AudioQuerySchema,
  HTTPValidationErrorSchema,
  MoraSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SynthesisMorphingModel } from './model'

export const synthesisMorphing = new Elysia()
  .model({
    AccentPhrase: AccentPhraseSchema,
    AudioQuery: AudioQuerySchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Mora: MoraSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/synthesis_morphing', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SynthesisMorphingModel._synthesis_morphingQuery,
    body: 'AudioQuery',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成'],
      summary: '2種類のスタイルでモーフィングした音声を合成する',
      description:
        '指定された 2 種類のスタイルで音声を合成、指定した割合でモーフィングした音声を得ます。<br>\nモーフィングの割合は `morph_rate` で指定でき、0.0 でベースのスタイル、1.0 でターゲットのスタイルに近づきます。<br>\nAivisSpeech Engine では話者ごとに発声タイミングが異なる関係で実装不可能なため (動作こそするが聴くに耐えない) 、\n常に 400 Bad Request を返します。',
      operationId: '_synthesis_morphing',
    },
  })
