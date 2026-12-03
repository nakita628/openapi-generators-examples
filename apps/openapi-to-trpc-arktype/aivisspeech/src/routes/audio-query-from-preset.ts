import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AudioQuerySchema } from '../components'

const t = initTRPC.create()

export const audioQueryFromPresetRouter = t.router({
  postAudioQueryFromPreset: t.procedure
    .input(
      type({
        text: 'string',
        preset_id: 'number.integer',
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
