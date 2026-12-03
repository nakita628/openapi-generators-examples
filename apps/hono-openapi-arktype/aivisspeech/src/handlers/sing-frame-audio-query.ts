import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FrameAudioQuerySchema, HTTPValidationErrorSchema, ScoreSchema } from '../components'

export const singFrameAudioQueryHandler = new Hono().post(
  '/sing_frame_audio_query',
  describeRoute({
    tags: ['クエリ作成'],
    summary:
      'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
    operationId: 'sing_frame_audio_query',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(FrameAudioQuerySchema) } },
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
  validator('json', ScoreSchema),
  (c) => { throw new Error('Not implemented') },
)
