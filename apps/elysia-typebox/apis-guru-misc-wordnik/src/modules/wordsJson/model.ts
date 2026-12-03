import { t, type UnwrapSchema } from 'elysia'

export const WordsJsonModel = {
  getRandomWordQuery: t.Object({
    hasDictionaryDef: t.Optional(t.String({ default: 'true' })),
    includePartOfSpeech: t.Optional(t.String()),
    excludePartOfSpeech: t.Optional(t.String()),
    minCorpusCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxCorpusCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    minDictionaryCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    maxDictionaryCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    minLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    maxLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
  }),
  getRandomWordsQuery: t.Object({
    hasDictionaryDef: t.Optional(t.String({ default: 'true' })),
    includePartOfSpeech: t.Optional(t.String()),
    excludePartOfSpeech: t.Optional(t.String()),
    minCorpusCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxCorpusCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    minDictionaryCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    maxDictionaryCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    minLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    maxLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    sortBy: t.Optional(t.UnionEnum(['alpha', 'count'], { default: undefined })),
    sortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
  reverseDictionaryQuery: t.Object({
    query: t.String(),
    findSenseForWord: t.Optional(t.String()),
    includeSourceDictionaries: t.Optional(
      t.UnionEnum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'], {
        default: undefined,
      }),
    ),
    excludeSourceDictionaries: t.Optional(
      t.UnionEnum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'], {
        default: undefined,
      }),
    ),
    includePartOfSpeech: t.Optional(t.String()),
    excludePartOfSpeech: t.Optional(t.String()),
    minCorpusCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    maxCorpusCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    minLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    maxLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    expandTerms: t.Optional(t.String()),
    includeTags: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    sortBy: t.Optional(t.UnionEnum(['alpha', 'count'], { default: undefined })),
    sortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    skip: t.Optional(t.String({ default: '0' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
  searchWordsParams: t.Object({ query: t.String() }),
  searchWordsQuery: t.Object({
    allowRegex: t.Optional(t.String({ default: 'false' })),
    caseSensitive: t.Optional(t.String({ default: 'true' })),
    includePartOfSpeech: t.Optional(t.String()),
    excludePartOfSpeech: t.Optional(t.String()),
    minCorpusCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    maxCorpusCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    minDictionaryCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    maxDictionaryCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    minLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    maxLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
  getWordOfTheDayQuery: t.Object({ date: t.Optional(t.String()) }),
} as const

export type WordsJsonModel = {
  [k in keyof typeof WordsJsonModel]: UnwrapSchema<(typeof WordsJsonModel)[k]>
}
