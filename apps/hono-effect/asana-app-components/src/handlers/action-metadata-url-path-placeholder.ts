import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const actionMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/action.metadata_url_path_placeholder',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        action: Schema.optionalKey(Schema.String),
        action_type: Schema.String,
        project: Schema.String,
        workspace: Schema.String,
        user: Schema.String,
        expires_at: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
