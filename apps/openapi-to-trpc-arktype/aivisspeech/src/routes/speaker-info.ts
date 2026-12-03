import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpeakerInfoSchema } from '../components'

const t = initTRPC.create()

export const speakerInfoRouter = t.router({
  getSpeakerInfo: t.procedure
    .input(
      type({
        speaker_uuid: 'string',
        'resource_format?': "'base64' | 'url'",
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      }),
    )
    .output(SpeakerInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
