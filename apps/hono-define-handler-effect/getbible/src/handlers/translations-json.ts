import { Hono } from 'hono'
import { getTranslationsJsonHandler } from '../routes'

export const translationsJsonHandler = new Hono().get(
  '/translations.json',
  getTranslationsJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
