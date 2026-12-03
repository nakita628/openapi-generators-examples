import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AudioQuerySchema } from '../components'

export const multiSynthesisHandler = new Hono().post(
  '/multi_synthesis',
  describeRoute({
    tags: ['音声合成'],
    summary: '複数まとめて音声合成する',
    operationId: 'multi_synthesis',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/zip': { schema: resolver(z.file()) } },
      },
      '422': { description: 'クエリが空またはサンプリングレートが不一致' },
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
  validator('json', z.array(AudioQuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
