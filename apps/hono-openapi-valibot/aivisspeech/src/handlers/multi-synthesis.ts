import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/zip': { schema: resolver(v.file()) } },
      },
      '422': { description: 'クエリが空またはサンプリングレートが不一致' },
    },
  }),
  validator(
    'query',
    v.object({
      speaker: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      enable_interrogative_upspeak: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      ),
      core_version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
      ),
    }),
  ),
  validator('json', v.array(AudioQuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
