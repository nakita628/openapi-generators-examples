import { Hono } from 'hono'
import {
  getWordsJsonRandomWordHandler,
  getWordsJsonRandomWordsHandler,
  getWordsJsonReverseDictionaryHandler,
  getWordsJsonSearchQueryHandler,
  getWordsJsonWordOfTheDayHandler,
} from '../routes'

export const wordsJsonHandler = new Hono()
  .get(
    '/words.json/randomWord',
    getWordsJsonRandomWordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/words.json/randomWords',
    getWordsJsonRandomWordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/words.json/reverseDictionary',
    getWordsJsonReverseDictionaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/words.json/search/:query',
    getWordsJsonSearchQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/words.json/wordOfTheDay',
    getWordsJsonWordOfTheDayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
