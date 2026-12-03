import { Hono } from 'hono'
import {
  getWordlistSourceLangFiltersAdvancedHandler,
  getWordlistSourceLangFiltersBasicHandler,
} from '../routes'

export const wordlistHandler = new Hono()
  .get(
    '/wordlist/:source_lang/:filters_advanced',
    getWordlistSourceLangFiltersAdvancedHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wordlist/:source_lang/:filters_basic',
    getWordlistSourceLangFiltersBasicHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
