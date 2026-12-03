import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Zip5Schema } from '../components'

export const usZipLookupsHandler = new Hono().post(
  '/us_zip_lookups',
  sValidator('json', Zip5Schema),
  sValidator('form', Zip5Schema),
  (c) => { throw new Error('Not implemented') },
)
