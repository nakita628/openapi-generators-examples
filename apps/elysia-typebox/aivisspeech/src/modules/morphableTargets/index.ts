import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  MorphableTargetInfoSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { MorphableTargetsModel } from './model'

export const morphableTargets = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    MorphableTargetInfo: MorphableTargetInfoSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/morphable_targets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MorphableTargetsModel.morphable_targetsQuery,
    body: MorphableTargetsModel.morphable_targetsBody,
    response: {
      200: MorphableTargetsModel.morphable_targetsResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['音声合成'],
      summary: '指定したスタイルに対してエンジン内のキャラクターがモーフィングが可能か判定する',
      description:
        '指定されたベーススタイルに対してエンジン内の各キャラクターがモーフィング機能を利用可能か返します。<br>\nモーフィングの許可/禁止は `/speakers `の `speaker.supported_features.synthesis_morphing` に記載されています。<br>\nプロパティが存在しない場合は、モーフィングが許可されているとみなします。<br>\n返り値のスタイル ID は string 型なので注意。<br>\nAivisSpeech Engine では話者ごとに発声タイミングが異なる関係で実装不可能なため (動作こそするが聴くに耐えない) 、\n全ての話者でモーフィングが禁止されています。',
      operationId: 'morphable_targets',
    },
  })
