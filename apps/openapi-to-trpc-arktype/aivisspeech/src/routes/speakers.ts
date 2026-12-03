import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpeakerSchema } from '../components'

const t = initTRPC.create()

export const speakersRouter = t.router({
  getSpeakers: t.procedure
    .input(
      type({
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      }),
    )
    .output(type(SpeakerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
