import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FrameAudioQuerySchema, NoteSchema } from '../components'

const t = initTRPC.create()

export const singFrameAudioQueryRouter = t.router({
  postSingFrameAudioQuery: t.procedure
    .input(
      type({
        speaker: 'number.integer',
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
        notes: type(NoteSchema).array().describe('音符のリスト'),
      }),
    )
    .output(FrameAudioQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
