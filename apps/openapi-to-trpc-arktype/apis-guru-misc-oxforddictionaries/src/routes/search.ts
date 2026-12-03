import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WordlistSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchSourceLang: t.procedure
    .input(
      type({
        source_lang: "'en' | 'es' | 'hi' | 'lv' | 'sw' | 'ta' | 'gu'",
        'q?': 'string',
        'prefix?': "'false' | 'true'",
        'regions?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchSourceSearchLanguageTranslationsTargetSearchLanguage: t.procedure
    .input(
      type({
        source_search_language:
          "'en' | 'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'de' | 'pt'",
        target_search_language: "'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ro' | 'de' | 'pt'",
        'q?': 'string',
        'prefix?': "'false' | 'true'",
        'regions?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
