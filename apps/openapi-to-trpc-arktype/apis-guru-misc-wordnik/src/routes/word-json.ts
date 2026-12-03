import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const wordJsonRouter = t.router({
  getWordJsonWordAudio: t.procedure
    .input(
      type({
        word: 'string',
        'useCanonical?': "'false' | 'true'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordDefinitions: t.procedure
    .input(
      type({
        word: 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'partOfSpeech?': type.enumerated(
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
        ),
        'includeRelated?': 'string',
        'sourceDictionaries?': "'all' | 'ahd-5' | 'century' | 'wiktionary' | 'webster' | 'wordnet'",
        'useCanonical?': "'false' | 'true'",
        'includeTags?': "'false' | 'true'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordEtymologies: t.procedure
    .input(type({ word: 'string', 'useCanonical?': "'false' | 'true'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordExamples: t.procedure
    .input(
      type({
        word: 'string',
        'includeDuplicates?': "'false' | 'true'",
        'useCanonical?': "'false' | 'true'",
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordFrequency: t.procedure
    .input(
      type({
        word: 'string',
        'useCanonical?': "'false' | 'true'",
        'startYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'endYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordHyphenation: t.procedure
    .input(
      type({
        word: 'string',
        'useCanonical?': "'false' | 'true'",
        'sourceDictionary?': "'ahd-5' | 'century' | 'wiktionary' | 'webster' | 'wordnet'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordPhrases: t.procedure
    .input(
      type({
        word: 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'wlmi?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'useCanonical?': "'false' | 'true'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordPronunciations: t.procedure
    .input(
      type({
        word: 'string',
        'useCanonical?': "'false' | 'true'",
        'sourceDictionary?':
          "'ahd-5' | 'century' | 'cmu' | 'macmillan' | 'wiktionary' | 'webster' | 'wordnet'",
        'typeFormat?': "'ahd-5' | 'arpabet' | 'gcide-diacritical' | 'IPA'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordRelatedWords: t.procedure
    .input(
      type({
        word: 'string',
        'useCanonical?': "'false' | 'true'",
        'relationshipTypes?': type.enumerated(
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
        ),
        'limitPerRelationshipType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordJsonWordScrabbleScore: t.procedure.input(type({ word: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWordJsonWordTopExample: t.procedure
    .input(type({ word: 'string', 'useCanonical?': "'false' | 'true'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
