import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AudioQuerySchema } from '../components'

const t = initTRPC.create()

export const audioQueryRouter = t.router({
  postAudioQuery: t.procedure
    .input(
      type({
        text: 'string',
        speaker: 'number.integer',
        'enable_katakana_english?': type('boolean').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      }),
    )
    .output(AudioQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
