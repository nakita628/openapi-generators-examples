import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const initializeSpeakerHandler = new Hono().post(
  '/initialize_speaker',
  sValidator(
    'query',
    type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'skip_reinit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('既にロード済みの音声合成モデルの再ロードをスキップするかどうか'),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
