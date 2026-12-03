import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      speaker: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  ),
  validator('json', ScoreSchema),
  (c) => { throw new Error('Not implemented') },
)
