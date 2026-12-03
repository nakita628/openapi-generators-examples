import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const initializeSpeakerRouter = t.router({
  postInitializeSpeaker: t.procedure
    .input(
      type({
        speaker: 'number.integer',
        'skip_reinit?': type('boolean').describe(
          '既にロード済みの音声合成モデルの再ロードをスキップするかどうか',
        ),
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
