import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema } from '../components'

export const initializeSpeakerHandler = new Hono().post(
  '/initialize_speaker',
  describeRoute({
    tags: ['音声合成モデル管理'],
    summary: '指定されたスタイル ID に紐づく音声合成モデルをロードする',
    description:
      '指定されたスタイル ID に紐づく音声合成モデルをロードします。<br>\n実行しなくても他の API は利用できますが、音声合成の初回実行時に時間がかかることがあります。',
    operationId: 'initialize_speaker',
    responses: {
      '204': { description: 'Successful Response' },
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
      skip_reinit: z
        .stringbool()
        .default(false)
        .meta({ description: '既にロード済みの音声合成モデルの再ロードをスキップするかどうか' })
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
  (c) => { throw new Error('Not implemented') },
)
