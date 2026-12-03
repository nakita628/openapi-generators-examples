import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateImportURLRequestSchema } from '../components'

export const importUrlsHandler = new Hono().post(
  '/import_urls',
  tbValidator('json', CreateImportURLRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
