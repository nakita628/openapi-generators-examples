import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccentPhraseSchema } from '../components'

const t = initTRPC.create()

export const accentPhrasesRouter = t.router({
  postAccentPhrases: t.procedure
    .input(
      type({
        text: 'string',
        speaker: 'number.integer',
        'is_kana?': 'boolean',
        'enable_katakana_english?': type('boolean').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      }),
    )
    .output(type(AccentPhraseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
