import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AudioQuerySchema, HTTPValidationErrorSchema } from '../components'

export const synthesisHandler = new Hono().post(
  '/synthesis',
  describeRoute({
    tags: ['音声合成'],
    summary: '音声合成する',
    description: '指定されたスタイル ID に紐づく音声合成モデルを用いて音声合成を行います。',
    operationId: 'synthesis',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'audio/wav': { schema: resolver(z.file()) } },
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
      enable_interrogative_upspeak: z
        .stringbool()
        .default(true)
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  ),
  validator('json', AudioQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
