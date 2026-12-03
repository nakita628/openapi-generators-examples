import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BodySingFrameF0SingFrameF0PostSchema } from '../components'

export const singFrameF0Handler = new Hono().post(
  '/sing_frame_f0',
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
  sValidator('json', BodySingFrameF0SingFrameF0PostSchema),
  (c) => { throw new Error('Not implemented') },
)
