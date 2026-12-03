import { Hono } from 'hono'
import { postMetadataQueriesExecuteReadHandler } from '../routes'

export const metadataQueriesHandler = new Hono().post(
  '/metadata_queries/execute_read',
  postMetadataQueriesExecuteReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
