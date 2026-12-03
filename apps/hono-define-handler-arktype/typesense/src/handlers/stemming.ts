import { Hono } from 'hono'
import {
  getStemmingDictionariesHandler,
  getStemmingDictionariesDictionaryIdHandler,
  postStemmingDictionariesImportHandler,
} from '../routes'

export const stemmingHandler = new Hono()
  .get(
    '/stemming/dictionaries',
    getStemmingDictionariesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stemming/dictionaries/:dictionaryId',
    getStemmingDictionariesDictionaryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stemming/dictionaries/import',
    postStemmingDictionariesImportHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
