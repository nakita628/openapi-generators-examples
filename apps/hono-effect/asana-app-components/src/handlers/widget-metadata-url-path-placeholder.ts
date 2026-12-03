import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const widgetMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/widget_metadata_url_path_placeholder',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        resource_url: Schema.String,
        workspace: Schema.String,
        task: Schema.String,
        user: Schema.String,
        attachment: Schema.String,
        expires_at: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
