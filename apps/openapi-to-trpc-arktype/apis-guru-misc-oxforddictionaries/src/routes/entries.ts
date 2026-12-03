import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RetrieveEntrySchema, SentencesResultsSchema, ThesaurusSchema } from '../components'

const t = initTRPC.create()

export const entriesRouter = t.router({
  getEntriesSourceLanguageWordIdSentences: t.procedure
    .input(type({ source_language: "'en' | 'es'", word_id: 'string' }))
    .output(SentencesResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordId: t.procedure
    .input(
      type({
        source_lang: "'en' | 'es' | 'lv' | 'hi' | 'sw' | 'ta' | 'gu' | 'fr'",
        word_id: 'string',
      }),
    )
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdAntonyms: t.procedure
    .input(type({ source_lang: "'en'", word_id: 'string' }))
    .output(ThesaurusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdRegionsRegion: t.procedure
    .input(type({ source_lang: "'en'", word_id: 'string', region: "'gb' | 'us'" }))
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdSynonyms: t.procedure
    .input(type({ source_lang: "'en'", word_id: 'string' }))
    .output(ThesaurusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdSynonymsAntonyms: t.procedure
    .input(type({ source_lang: "'en'", word_id: 'string' }))
    .output(ThesaurusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdFilters: t.procedure
    .input(
      type({
        source_lang: "'en' | 'es' | 'lv' | 'hi' | 'sw' | 'ta' | 'gu' | 'fr'",
        word_id: 'string',
        filters: 'string',
      }),
    )
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguage: t.procedure
    .input(
      type({
        source_translation_language:
          "'en' | 'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'de' | 'pt'",
        word_id: 'string',
        target_translation_language:
          "'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ro' | 'de' | 'pt'",
      }),
    )
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
