import { Hono } from 'hono'
import { getEmbeddingsQueryHubScriptsHandler } from '../routes'

export const embeddingsHandler = new Hono().get(
  '/embeddings/query_hub_scripts',
  getEmbeddingsQueryHubScriptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
