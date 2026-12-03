import { Hono } from 'hono'
import {
  getV3GlossariesHandler,
  postV3GlossariesHandler,
  getV3GlossariesGlossaryIdHandler,
  deleteV3GlossariesGlossaryIdHandler,
  patchV3GlossariesGlossaryIdHandler,
  getV3GlossariesGlossaryIdEntriesHandler,
  putV3GlossariesGlossaryIdDictionariesHandler,
  deleteV3GlossariesGlossaryIdDictionariesHandler,
  getV3SpokenTermsHandler,
  postV3SpokenTermsHandler,
  getV3SpokenTermsSpokenTermsIdHandler,
  deleteV3SpokenTermsSpokenTermsIdHandler,
  patchV3SpokenTermsSpokenTermsIdHandler,
  getV3SpokenTermsSpokenTermsIdEntriesHandler,
  putV3SpokenTermsSpokenTermsIdTermListsHandler,
  deleteV3SpokenTermsSpokenTermsIdTermListsHandler,
  getV3LanguagesResourcesHandler,
  getV3LanguagesHandler,
  getV3TranslationMemoriesHandler,
  postV3TranslationMemoriesImportHandler,
  getV3TranslationMemoriesJobsJobIdHandler,
  getV3TranslationMemoriesTranslationMemoryIdHandler,
  deleteV3TranslationMemoriesTranslationMemoryIdHandler,
  getV3TranslationMemoriesTranslationMemoryIdSegmentsHandler,
  postV3TranslationMemoriesTranslationMemoryIdExportHandler,
  getV3StyleProfilesHandler,
  postV3StyleProfilesHandler,
  getV3StyleProfilesStyleProfileIdHandler,
  deleteV3StyleProfilesStyleProfileIdHandler,
  patchV3StyleProfilesStyleProfileIdHandler,
  getV3StyleRulesHandler,
  postV3StyleRulesHandler,
  getV3StyleRulesStyleIdHandler,
  deleteV3StyleRulesStyleIdHandler,
  patchV3StyleRulesStyleIdHandler,
  putV3StyleRulesStyleIdConfiguredRulesHandler,
  postV3StyleRulesStyleIdCustomInstructionsHandler,
  getV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler,
  putV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler,
  deleteV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler,
  getV3VoiceRealtimeHandler,
  postV3VoiceRealtimeHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/glossaries',
    getV3GlossariesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/glossaries',
    postV3GlossariesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/glossaries/:glossary_id',
    getV3GlossariesGlossaryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/glossaries/:glossary_id',
    deleteV3GlossariesGlossaryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3/glossaries/:glossary_id',
    patchV3GlossariesGlossaryIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/glossaries/:glossary_id/entries',
    getV3GlossariesGlossaryIdEntriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/glossaries/:glossary_id/dictionaries',
    putV3GlossariesGlossaryIdDictionariesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/glossaries/:glossary_id/dictionaries',
    deleteV3GlossariesGlossaryIdDictionariesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/spoken-terms',
    getV3SpokenTermsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/spoken-terms',
    postV3SpokenTermsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id',
    getV3SpokenTermsSpokenTermsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id',
    deleteV3SpokenTermsSpokenTermsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3/spoken-terms/:spoken_terms_id',
    patchV3SpokenTermsSpokenTermsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/spoken-terms/:spoken_terms_id/entries',
    getV3SpokenTermsSpokenTermsIdEntriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    putV3SpokenTermsSpokenTermsIdTermListsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/spoken-terms/:spoken_terms_id/term-lists',
    deleteV3SpokenTermsSpokenTermsIdTermListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/languages/resources',
    getV3LanguagesResourcesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/languages',
    getV3LanguagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/translation_memories',
    getV3TranslationMemoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/translation_memories/import',
    postV3TranslationMemoriesImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/translation_memories/jobs/:job_id',
    getV3TranslationMemoriesJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/translation_memories/:translation_memory_id',
    getV3TranslationMemoriesTranslationMemoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/translation_memories/:translation_memory_id',
    deleteV3TranslationMemoriesTranslationMemoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/translation_memories/:translation_memory_id/segments',
    getV3TranslationMemoriesTranslationMemoryIdSegmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/translation_memories/:translation_memory_id/export',
    postV3TranslationMemoriesTranslationMemoryIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/style_profiles',
    getV3StyleProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/style_profiles',
    postV3StyleProfilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/style_profiles/:style_profile_id',
    getV3StyleProfilesStyleProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/style_profiles/:style_profile_id',
    deleteV3StyleProfilesStyleProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3/style_profiles/:style_profile_id',
    patchV3StyleProfilesStyleProfileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/style_rules',
    getV3StyleRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/style_rules',
    postV3StyleRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/style_rules/:style_id',
    getV3StyleRulesStyleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/style_rules/:style_id',
    deleteV3StyleRulesStyleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3/style_rules/:style_id',
    patchV3StyleRulesStyleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/style_rules/:style_id/configured_rules',
    putV3StyleRulesStyleIdConfiguredRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/style_rules/:style_id/custom_instructions',
    postV3StyleRulesStyleIdCustomInstructionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    getV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    putV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/style_rules/:style_id/custom_instructions/:instruction_id',
    deleteV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/voice/realtime',
    getV3VoiceRealtimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/voice/realtime',
    postV3VoiceRealtimeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
