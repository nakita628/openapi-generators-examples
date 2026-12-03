import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MetadataQuerySchema } from '../components'

export const metadataQueriesHandler = new Hono().post(
  '/metadata_queries/execute_read',
  sValidator('json', Schema.toStandardSchemaV1(MetadataQuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
