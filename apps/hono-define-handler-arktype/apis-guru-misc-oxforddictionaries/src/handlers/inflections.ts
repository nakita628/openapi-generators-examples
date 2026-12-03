import { Hono } from 'hono'
import { getInflectionsSourceLangWordIdFiltersHandler } from '../routes'

export const inflectionsHandler = new Hono().get(
  '/inflections/:source_lang/:word_id/:filters',
  getInflectionsSourceLangWordIdFiltersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
