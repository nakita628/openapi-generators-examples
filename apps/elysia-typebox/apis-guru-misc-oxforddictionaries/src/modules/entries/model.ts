import { t, type UnwrapSchema } from 'elysia'

export const EntriesModel = {
  getEntriesBySource_translation_languageByWord_idSentencesParams: t.Object({
    source_translation_language: t.UnionEnum(['en', 'es'], { default: undefined }),
    word_id: t.String({ default: 'ace' }),
  }),
  getEntriesBySource_translation_languageByWord_idSentencesHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getEntriesBySource_translation_languageByWord_idParams: t.Object({
    source_translation_language: t.UnionEnum(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr'], {
      default: undefined,
    }),
    word_id: t.String({ default: 'ace' }),
  }),
  getEntriesBySource_translation_languageByWord_idHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getEntriesBySource_translation_languageByWord_idAntonymsParams: t.Object({
    source_translation_language: t.Literal('en'),
    word_id: t.String({ default: 'ace' }),
  }),
  getEntriesBySource_translation_languageByWord_idAntonymsHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getEntriesBySourceTranslationLanguageByWordIdRegionsByRegionParams: t.Object({
    source_translation_language: t.Literal('en'),
    word_id: t.String({ default: 'ace' }),
    region: t.UnionEnum(['gb', 'us'], { default: undefined }),
  }),
  getEntriesBySourceTranslationLanguageByWordIdRegionsByRegionHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getEntriesBySource_translation_languageByWord_idSynonymsParams: t.Object({
    source_translation_language: t.Literal('en'),
    word_id: t.String({ default: 'ace' }),
  }),
  getEntriesBySource_translation_languageByWord_idSynonymsHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getEntriesBySourceTranslationLanguageByWordIdSynonymsAntonymsParams: t.Object({
    source_translation_language: t.Literal('en'),
    word_id: t.String({ default: 'ace' }),
  }),
  getEntriesBySourceTranslationLanguageByWordIdSynonymsAntonymsHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getEntriesBySource_translation_languageByWord_idByFiltersParams: t.Object({
    source_translation_language: t.UnionEnum(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr'], {
      default: undefined,
    }),
    word_id: t.String({ default: 'ace' }),
    filters: t.String({ default: 'grammaticalFeatures=singular,past;lexicalCategory=noun' }),
  }),
  getEntriesBySource_translation_languageByWord_idByFiltersHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getEntriesBySourceTranslationLanguageByWordIdTranslationsByTargetTranslationLanguageParams:
    t.Object({
      source_translation_language: t.UnionEnum(
        ['en', 'es', 'nso', 'zu', 'ms', 'id', 'tn', 'ur', 'de', 'pt'],
        { default: undefined },
      ),
      word_id: t.String({ default: 'change' }),
      target_translation_language: t.UnionEnum(
        ['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt'],
        { default: undefined },
      ),
    }),
  getEntriesBySourceTranslationLanguageByWordIdTranslationsByTargetTranslationLanguageHeaders:
    t.Object({
      app_id: t.String({ default: '5037d509' }),
      app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
    }),
} as const

export type EntriesModel = {
  [k in keyof typeof EntriesModel]: UnwrapSchema<(typeof EntriesModel)[k]>
}
