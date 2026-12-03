import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/zip': { schema: resolver(type('File')) } },
      },
      '422': { description: 'クエリが空またはサンプリングレートが不一致' },
    },
  }),
  validator(
    'query',
    type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'enable_interrogative_upspeak?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  ),
  validator('json', type(AudioQuerySchema).array()),
  (c) => { throw new Error('Not implemented') },
)
