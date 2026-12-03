import { Hono } from 'hono'
import { getMetadataHandler } from '../routes'

export const metadataHandler = new Hono().get(
  '/metadata',
  getMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
