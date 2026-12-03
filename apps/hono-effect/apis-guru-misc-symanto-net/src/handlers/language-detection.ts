import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LanguageDetectionRequestSchema } from '../components'

export const languageDetectionHandler = new Hono().post(
  '/language-detection',
  sValidator('json', Schema.toStandardSchemaV1(LanguageDetectionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
