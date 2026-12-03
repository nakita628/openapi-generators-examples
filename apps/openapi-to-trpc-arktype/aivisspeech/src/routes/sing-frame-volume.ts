import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FrameAudioQuerySchema, ScoreSchema } from '../components'

const t = initTRPC.create()

export const singFrameVolumeRouter = t.router({
  postSingFrameVolume: t.procedure
    .input(
      type({
        speaker: 'number.integer',
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
        score: ScoreSchema,
        frame_audio_query: FrameAudioQuerySchema,
      }),
    )
    .output(type('number[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
