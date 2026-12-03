import { t, type UnwrapSchema } from 'elysia'

export const StatsModel = {
  getStatsFrequencyNgramsBySource_langByCorpusByNgramSizeParams: t.Object({
    source_lang: t.String({ default: 'en' }),
    corpus: t.String({ default: 'nmc' }),
    'ngram-size': t.String({ default: 2 }),
  }),
  getStatsFrequencyNgramsBySource_langByCorpusByNgramSizeQuery: t.Object({
    tokens: t.Optional(t.String({ default: 'a word' })),
    contains: t.Optional(t.String()),
    punctuation: t.Optional(t.String()),
    format: t.Optional(t.String({ default: 'oup' })),
    minFrequency: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxFrequency: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    minDocumentFrequency: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxDocumentFrequency: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    collate: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 100 })),
  }),
  getStatsFrequencyNgramsBySource_langByCorpusByNgramSizeHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getStatsFrequencyWordBySource_langParams: t.Object({ source_lang: t.String({ default: 'en' }) }),
  getStatsFrequencyWordBySource_langQuery: t.Object({
    corpus: t.Optional(t.String({ default: 'nmc' })),
    wordform: t.Optional(t.String()),
    trueCase: t.Optional(t.String()),
    lemma: t.Optional(t.String({ default: 'test' })),
    lexicalCategory: t.Optional(t.String()),
  }),
  getStatsFrequencyWordBySource_langHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getStatsFrequencyWordsBySource_langParams: t.Object({ source_lang: t.String({ default: 'en' }) }),
  getStatsFrequencyWordsBySource_langQuery: t.Object({
    corpus: t.Optional(t.String({ default: 'nmc' })),
    wordform: t.Optional(t.String()),
    trueCase: t.Optional(t.String()),
    lemma: t.Optional(t.String({ default: 'test' })),
    lexicalCategory: t.Optional(t.String()),
    grammaticalFeatures: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    collate: t.Optional(t.String()),
    minFrequency: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxFrequency: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    minNormalizedFrequency: t.Optional(t.Number({ format: 'float' })),
    maxNormalizedFrequency: t.Optional(t.Number({ format: 'float' })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 100 })),
  }),
  getStatsFrequencyWordsBySource_langHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
