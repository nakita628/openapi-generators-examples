import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Zip5Schema } from '../components'

export const usZipLookupsHandler = new Hono().post(
  '/us_zip_lookups',
  tbValidator('json', Zip5Schema),
  tbValidator('form', Zip5Schema),
  (c) => { throw new Error('Not implemented') },
)
