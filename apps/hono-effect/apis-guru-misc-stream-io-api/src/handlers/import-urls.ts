import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateImportURLRequestSchema } from '../components'

export const importUrlsHandler = new Hono().post(
  '/import_urls',
  sValidator('json', Schema.toStandardSchemaV1(CreateImportURLRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
