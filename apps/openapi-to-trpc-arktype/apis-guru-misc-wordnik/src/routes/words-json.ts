import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const wordsJsonRouter = t.router({
  getWordsJsonRandomWord: t.procedure
    .input(
      type({
        'hasDictionaryDef?': 'string',
        'includePartOfSpeech?': 'string',
        'excludePartOfSpeech?': 'string',
        'minCorpusCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxCorpusCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minDictionaryCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxDictionaryCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonRandomWords: t.procedure
    .input(
      type({
        'hasDictionaryDef?': 'string',
        'includePartOfSpeech?': 'string',
        'excludePartOfSpeech?': 'string',
        'minCorpusCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxCorpusCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minDictionaryCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxDictionaryCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortBy?': "'alpha' | 'count'",
        'sortOrder?': "'asc' | 'desc'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonReverseDictionary: t.procedure
    .input(
      type({
        query: 'string',
        'findSenseForWord?': 'string',
        'includeSourceDictionaries?':
          "'ahd-5' | 'century' | 'cmu' | 'macmillan' | 'wiktionary' | 'webster' | 'wordnet'",
        'excludeSourceDictionaries?':
          "'ahd-5' | 'century' | 'cmu' | 'macmillan' | 'wiktionary' | 'webster' | 'wordnet'",
        'includePartOfSpeech?': 'string',
        'excludePartOfSpeech?': 'string',
        'minCorpusCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxCorpusCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expandTerms?': 'string',
        'includeTags?': "'false' | 'true'",
        'sortBy?': "'alpha' | 'count'",
        'sortOrder?': "'asc' | 'desc'",
        'skip?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonSearchQuery: t.procedure
    .input(
      type({
        'allowRegex?': 'string',
        query: 'string',
        'caseSensitive?': 'string',
        'includePartOfSpeech?': 'string',
        'excludePartOfSpeech?': 'string',
        'minCorpusCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxCorpusCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minDictionaryCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxDictionaryCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordsJsonWordOfTheDay: t.procedure.input(type({ 'date?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
