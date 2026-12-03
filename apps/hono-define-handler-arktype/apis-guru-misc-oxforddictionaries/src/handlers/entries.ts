import { Hono } from 'hono'
import {
  getEntriesSourceLanguageWordIdSentencesHandler,
  getEntriesSourceLangWordIdHandler,
  getEntriesSourceLangWordIdAntonymsHandler,
  getEntriesSourceLangWordIdRegionsRegionHandler,
  getEntriesSourceLangWordIdSynonymsHandler,
  getEntriesSourceLangWordIdSynonymsAntonymsHandler,
  getEntriesSourceLangWordIdFiltersHandler,
  getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguageHandler,
} from '../routes'

export const entriesHandler = new Hono()
  .get(
    '/entries/:source_language/:word_id/sentences',
    getEntriesSourceLanguageWordIdSentencesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entries/:source_lang/:word_id',
    getEntriesSourceLangWordIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entries/:source_lang/:word_id/antonyms',
    getEntriesSourceLangWordIdAntonymsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entries/:source_lang/:word_id/regions=:region',
    getEntriesSourceLangWordIdRegionsRegionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entries/:source_lang/:word_id/synonyms',
    getEntriesSourceLangWordIdSynonymsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entries/:source_lang/:word_id/synonyms;antonyms',
    getEntriesSourceLangWordIdSynonymsAntonymsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entries/:source_lang/:word_id/:filters',
    getEntriesSourceLangWordIdFiltersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entries/:source_translation_language/:word_id/translations=:target_translation_language',
    getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguageHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
