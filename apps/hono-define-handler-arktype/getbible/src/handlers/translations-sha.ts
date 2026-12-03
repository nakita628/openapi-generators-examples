import { Hono } from 'hono'
import { getTranslationsShaHandler } from '../routes'

export const translationsShaHandler = new Hono().get(
  '/translations.sha',
  getTranslationsShaHandler(async (c) => { throw new Error('Not implemented') }),
)
