import { Hono } from 'hono'
import { getTranslationsTxtHandler } from '../routes'

export const translationsTxtHandler = new Hono().get(
  '/translations.txt',
  getTranslationsTxtHandler(async (c) => { throw new Error('Not implemented') }),
)
