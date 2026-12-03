import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WordlistSchema } from '../components'

const t = initTRPC.create()

export const wordlistRouter = t.router({
  getWordlistSourceLangFiltersAdvanced: t.procedure
    .input(
      type({
        source_lang: "'en' | 'es' | 'hi' | 'lv' | 'sw' | 'ta' | 'gu'",
        filters_advanced: 'string',
        'exclude?': 'string',
        'exclude_senses?': 'string',
        'exclude_prime_senses?': 'string',
        'word_length?': 'string',
        'prefix?': 'string',
        'exact?': "'false' | 'true'",
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordlistSourceLangFiltersBasic: t.procedure
    .input(
      type({
        source_lang: "'en' | 'es' | 'hi' | 'lv' | 'sw' | 'ta' | 'gu'",
        filters_basic: 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
