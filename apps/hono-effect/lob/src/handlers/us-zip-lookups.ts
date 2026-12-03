import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { Zip5Schema } from '../components'

export const usZipLookupsHandler = new Hono().post(
  '/us_zip_lookups',
  sValidator('json', Schema.toStandardSchemaV1(Zip5Schema)),
  sValidator('form', Schema.toStandardSchemaV1(Zip5Schema)),
  (c) => { throw new Error('Not implemented') },
)
