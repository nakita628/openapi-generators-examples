import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ScoreSchema } from '../components'

export const singFrameAudioQueryHandler = new Hono().post(
  '/sing_frame_audio_query',
  sValidator(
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
  sValidator('json', ScoreSchema),
  (c) => { throw new Error('Not implemented') },
)
