import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateImportURLRequestSchema } from '../components'

export const importUrlsHandler = new Hono().post(
  '/import_urls',
  sValidator('json', CreateImportURLRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
