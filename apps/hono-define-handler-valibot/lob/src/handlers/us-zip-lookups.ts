import { Hono } from 'hono'
import { postUsZipLookupsHandler } from '../routes'

export const usZipLookupsHandler = new Hono().post(
  '/us_zip_lookups',
  postUsZipLookupsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
