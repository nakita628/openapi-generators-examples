import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccentPhraseSchema } from '../components'

const t = initTRPC.create()

export const moraLengthRouter = t.router({
  postMoraLength: t.procedure
    .input(
      type({
        speaker: 'number.integer',
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
        body: type(AccentPhraseSchema).array(),
      }),
    )
    .output(type(AccentPhraseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
