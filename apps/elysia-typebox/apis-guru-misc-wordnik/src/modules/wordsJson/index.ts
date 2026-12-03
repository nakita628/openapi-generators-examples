import { Elysia, t } from 'elysia'
import { WordsJsonModel } from './model'

export const wordsJson = new Elysia()
  .get('/words.json/randomWord', ({ query }) => { throw new Error('Not implemented') }, {
    query: WordsJsonModel.getRandomWordQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['words'],
      summary: 'Returns a single random WordObject',
      operationId: 'getRandomWord',
    },
  })
  .get('/words.json/randomWords', ({ query }) => { throw new Error('Not implemented') }, {
    query: WordsJsonModel.getRandomWordsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['words'],
      summary: 'Returns an array of random WordObjects',
      operationId: 'getRandomWords',
    },
  })
  .get('/words.json/reverseDictionary', ({ query }) => { throw new Error('Not implemented') }, {
    query: WordsJsonModel.reverseDictionaryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['words'],
      summary: 'Reverse dictionary search',
      operationId: 'reverseDictionary',
    },
  })
  .get('/words.json/search/:query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordsJsonModel.searchWordsParams,
    query: WordsJsonModel.searchWordsQuery,
    response: { 200: t.Void() },
    detail: { tags: ['words'], summary: 'Searches words', operationId: 'searchWords' },
  })
  .get('/words.json/wordOfTheDay', ({ query }) => { throw new Error('Not implemented') }, {
    query: WordsJsonModel.getWordOfTheDayQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['words'],
      summary: 'Returns a specific WordOfTheDay',
      operationId: 'getWordOfTheDay',
    },
  })
