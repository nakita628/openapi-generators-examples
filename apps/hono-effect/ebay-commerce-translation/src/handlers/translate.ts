import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TranslateRequestSchema } from '../components'

export const translateHandler = new Hono().post(
  '/translate',
  sValidator('json', Schema.toStandardSchemaV1(TranslateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
