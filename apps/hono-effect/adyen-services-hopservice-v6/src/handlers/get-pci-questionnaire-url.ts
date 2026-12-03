import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetPciUrlRequestSchema } from '../components'

export const getPciQuestionnaireUrlHandler = new Hono().post(
  '/getPciQuestionnaireUrl',
  sValidator('json', Schema.toStandardSchemaV1(GetPciUrlRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
