import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const metadataQueryIndicesHandler = new Hono().get(
  '/metadata_query_indices',
  sValidator(
    'query',
    v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
