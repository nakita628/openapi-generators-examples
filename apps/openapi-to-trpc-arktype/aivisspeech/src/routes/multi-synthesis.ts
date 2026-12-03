import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AudioQuerySchema } from '../components'

const t = initTRPC.create()

export const multiSynthesisRouter = t.router({
  postMultiSynthesis: t.procedure
    .input(
      type({
        speaker: 'number.integer',
        'enable_interrogative_upspeak?': type('boolean').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
        body: type(AudioQuerySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
