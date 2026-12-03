import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { LanguageDetectionRequestSchema } from '../components'

export const languageDetectionHandler = new Hono().post(
  '/language-detection',
  sValidator('json', LanguageDetectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
