import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const metadataQueryIndicesHandler = new Hono().get(
  '/metadata_query_indices',
  sValidator(
    'query',
    z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
