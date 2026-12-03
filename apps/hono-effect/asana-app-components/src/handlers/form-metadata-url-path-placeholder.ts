import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const formMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/form_metadata_url_path_placeholder',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        workspace: Schema.String,
        task: Schema.String,
        user: Schema.String,
        expires_at: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
