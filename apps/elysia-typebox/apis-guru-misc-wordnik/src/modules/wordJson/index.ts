import { Elysia, t } from 'elysia'
import { WordJsonModel } from './model'

export const wordJson = new Elysia()
  .get('/word.json/:word/audio', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getAudioParams,
    query: WordJsonModel.getAudioQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['word'],
      summary: 'Fetches audio metadata for a word.',
      description:
        'The metadata includes a time-expiring fileUrl which allows reading the audio file directly from the API.  Currently only audio pronunciations from the American Heritage Dictionary in mp3 format are supported.',
      operationId: 'getAudio',
    },
  })
  .get('/word.json/:word/definitions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getDefinitionsParams,
    query: WordJsonModel.getDefinitionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['word'],
      summary: 'Return definitions for a word',
      operationId: 'getDefinitions',
    },
  })
  .get('/word.json/:word/etymologies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getEtymologiesParams,
    query: WordJsonModel.getEtymologiesQuery,
    response: { 200: t.Void() },
    detail: { tags: ['word'], summary: 'Fetches etymology data', operationId: 'getEtymologies' },
  })
  .get('/word.json/:word/examples', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getExamplesParams,
    query: WordJsonModel.getExamplesQuery,
    response: { 200: t.Void() },
    detail: { tags: ['word'], summary: 'Returns examples for a word', operationId: 'getExamples' },
  })
  .get('/word.json/:word/frequency', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getWordFrequencyParams,
    query: WordJsonModel.getWordFrequencyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['word'],
      summary: 'Returns word usage over time',
      operationId: 'getWordFrequency',
    },
  })
  .get('/word.json/:word/hyphenation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getHyphenationParams,
    query: WordJsonModel.getHyphenationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['word'],
      summary: 'Returns syllable information for a word',
      operationId: 'getHyphenation',
    },
  })
  .get('/word.json/:word/phrases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getPhrasesParams,
    query: WordJsonModel.getPhrasesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['word'],
      summary: 'Fetches bi-gram phrases for a word',
      operationId: 'getPhrases',
    },
  })
  .get('/word.json/:word/pronunciations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getTextPronunciationsParams,
    query: WordJsonModel.getTextPronunciationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['word'],
      summary: 'Returns text pronunciations for a given word',
      operationId: 'getTextPronunciations',
    },
  })
  .get('/word.json/:word/relatedWords', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getRelatedWordsParams,
    query: WordJsonModel.getRelatedWordsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['word'],
      summary: 'Given a word as a string, returns relationships from the Word Graph',
      operationId: 'getRelatedWords',
    },
  })
  .get('/word.json/:word/scrabbleScore', ({ params }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getScrabbleScoreParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['word'],
      summary: 'Returns the Scrabble score for a word',
      operationId: 'getScrabbleScore',
    },
  })
  .get('/word.json/:word/topExample', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WordJsonModel.getTopExampleParams,
    query: WordJsonModel.getTopExampleQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['word'],
      summary: 'Returns a top example for a word',
      operationId: 'getTopExample',
    },
  })
