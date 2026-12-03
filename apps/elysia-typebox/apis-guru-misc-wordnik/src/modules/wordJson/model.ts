import { t, type UnwrapSchema } from 'elysia'

export const WordJsonModel = {
  getAudioParams: t.Object({ word: t.String() }),
  getAudioQuery: t.Object({
    useCanonical: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getDefinitionsParams: t.Object({ word: t.String() }),
  getDefinitionsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 200 }),
    ),
    partOfSpeech: t.Optional(
      t.UnionEnum(
        [
          'noun',
          'adjective',
          'verb',
          'adverb',
          'interjection',
          'pronoun',
          'preposition',
          'abbreviation',
          'affix',
          'article',
          'auxiliary-verb',
          'conjunction',
          'definite-article',
          'family-name',
          'given-name',
          'idiom',
          'imperative',
          'noun-plural',
          'noun-posessive',
          'past-participle',
          'phrasal-prefix',
          'proper-noun',
          'proper-noun-plural',
          'proper-noun-posessive',
          'suffix',
          'verb-intransitive',
          'verb-transitive',
        ],
        { default: undefined },
      ),
    ),
    includeRelated: t.Optional(t.String({ default: 'false' })),
    sourceDictionaries: t.Optional(
      t.UnionEnum(['all', 'ahd-5', 'century', 'wiktionary', 'webster', 'wordnet'], {
        default: undefined,
      }),
    ),
    useCanonical: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    includeTags: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
  }),
  getEtymologiesParams: t.Object({ word: t.String() }),
  getEtymologiesQuery: t.Object({
    useCanonical: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
  }),
  getExamplesParams: t.Object({ word: t.String() }),
  getExamplesQuery: t.Object({
    includeDuplicates: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    useCanonical: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    skip: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
  }),
  getWordFrequencyParams: t.Object({ word: t.String() }),
  getWordFrequencyQuery: t.Object({
    useCanonical: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    startYear: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1800 }),
    ),
    endYear: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 2012 }),
    ),
  }),
  getHyphenationParams: t.Object({ word: t.String() }),
  getHyphenationQuery: t.Object({
    useCanonical: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    sourceDictionary: t.Optional(
      t.UnionEnum(['ahd-5', 'century', 'wiktionary', 'webster', 'wordnet'], { default: undefined }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getPhrasesParams: t.Object({ word: t.String() }),
  getPhrasesQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5 }),
    ),
    wlmi: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    useCanonical: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
  }),
  getTextPronunciationsParams: t.Object({ word: t.String() }),
  getTextPronunciationsQuery: t.Object({
    useCanonical: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    sourceDictionary: t.Optional(
      t.UnionEnum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'], {
        default: undefined,
      }),
    ),
    typeFormat: t.Optional(
      t.UnionEnum(['ahd-5', 'arpabet', 'gcide-diacritical', 'IPA'], { default: undefined }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getRelatedWordsParams: t.Object({ word: t.String() }),
  getRelatedWordsQuery: t.Object({
    useCanonical: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    relationshipTypes: t.Optional(
      t.UnionEnum(
        [
          'synonym',
          'antonym',
          'variant',
          'equivalent',
          'cross-reference',
          'related-word',
          'rhyme',
          'form',
          'etymologically-related-term',
          'hypernym',
          'hyponym',
          'inflected-form',
          'primary',
          'same-context',
          'verb-form',
          'verb-stem',
          'has_topic',
        ],
        { default: undefined },
      ),
    ),
    limitPerRelationshipType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
  getScrabbleScoreParams: t.Object({ word: t.String() }),
  getTopExampleParams: t.Object({ word: t.String() }),
  getTopExampleQuery: t.Object({
    useCanonical: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
  }),
} as const

export type WordJsonModel = {
  [k in keyof typeof WordJsonModel]: UnwrapSchema<(typeof WordJsonModel)[k]>
}
