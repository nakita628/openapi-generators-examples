import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LanguageDetectionRequestSchema } from '../components'

export const languageDetectionHandler = new Hono().post(
  '/language-detection',
  tbValidator('json', LanguageDetectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
