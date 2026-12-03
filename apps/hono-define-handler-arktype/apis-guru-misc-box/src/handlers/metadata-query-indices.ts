import { Hono } from 'hono'
import { getMetadataQueryIndicesHandler } from '../routes'

export const metadataQueryIndicesHandler = new Hono().get(
  '/metadata_query_indices',
  getMetadataQueryIndicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
