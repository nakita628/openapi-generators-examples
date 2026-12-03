import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const metadataQueryIndicesHandler = new Hono().get(
  '/metadata_query_indices',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        scope: Schema.Literals(['global', 'enterprise']),
        template_key: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
