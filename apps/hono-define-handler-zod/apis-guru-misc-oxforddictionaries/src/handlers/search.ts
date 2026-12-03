import { Hono } from 'hono'
import {
  getSearchSourceLangHandler,
  getSearchSourceSearchLanguageTranslationsTargetSearchLanguageHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/:source_lang',
    getSearchSourceLangHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:source_search_language/translations=:target_search_language',
    getSearchSourceSearchLanguageTranslationsTargetSearchLanguageHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
