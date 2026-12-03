import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HTTPValidationErrorSchema } from '../components'

export const isInitializedSpeakerHandler = new Hono().get(
  '/is_initialized_speaker',
  describeRoute({
    tags: ['音声合成モデル管理'],
    summary: '指定されたスタイル ID に紐づく音声合成モデルがロードされているかを確認する',
    description:
      '指定されたスタイル ID に紐づく音声合成モデルがロードされているかどうかを返します。',
    operationId: 'is_initialized_speaker',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(type('boolean')) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
