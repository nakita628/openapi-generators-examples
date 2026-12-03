import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MetadataQuerySchema } from '../components'

export const metadataQueriesHandler = new Hono().post(
  '/metadata_queries/execute_read',
  tbValidator('json', MetadataQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
