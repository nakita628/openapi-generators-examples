import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MetadataQuerySchema } from '../components'

export const metadataQueriesHandler = new Hono().post(
  '/metadata_queries/execute_read',
  sValidator('json', MetadataQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
