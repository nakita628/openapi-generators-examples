import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema, MorphableTargetInfoSchema } from '../components'

export const morphableTargetsHandler = new Hono().post(
  '/morphable_targets',
  describeRoute({
    tags: ['音声合成'],
    summary: '指定したスタイルに対してエンジン内のキャラクターがモーフィングが可能か判定する',
    description:
      '指定されたベーススタイルに対してエンジン内の各キャラクターがモーフィング機能を利用可能か返します。<br>\nモーフィングの許可/禁止は `/speakers `の `speaker.supported_features.synthesis_morphing` に記載されています。<br>\nプロパティが存在しない場合は、モーフィングが許可されているとみなします。<br>\n返り値のスタイル ID は string 型なので注意。<br>\nAivisSpeech Engine では話者ごとに発声タイミングが異なる関係で実装不可能なため (動作こそするが聴くに耐えない) 、\n全ての話者でモーフィングが禁止されています。',
    operationId: 'morphable_targets',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': {
            schema: resolver(v.array(v.record(v.string(), MorphableTargetInfoSchema))),
          },
        },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        core_version: v.pipe(
          v.string(),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
      }),
    ),
  ),
  validator('json', v.array(v.pipe(v.number(), v.integer()))),
  (c) => { throw new Error('Not implemented') },
)
