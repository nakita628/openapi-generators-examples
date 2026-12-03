import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputTranslateStringSchema } from '../components'

export const translateStringHandler = new Hono().post(
  '/TranslateString',
  sValidator('json', Schema.toStandardSchemaV1(InputTranslateStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
