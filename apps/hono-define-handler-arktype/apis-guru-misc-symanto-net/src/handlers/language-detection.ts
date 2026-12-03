import { Hono } from 'hono'
import { postLanguageDetectionHandler } from '../routes'

export const languageDetectionHandler = new Hono().post(
  '/language-detection',
  postLanguageDetectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
