import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const metadataQueryIndicesHandler = new Hono().get(
  '/metadata_query_indices',
  sValidator('query', type({ scope: "'global' | 'enterprise'", template_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
