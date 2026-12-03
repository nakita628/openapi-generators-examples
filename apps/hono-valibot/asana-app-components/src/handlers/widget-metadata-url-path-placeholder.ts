import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const widgetMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/widget_metadata_url_path_placeholder',
  sValidator(
    'query',
    v.object({
      resource_url: v.string(),
      workspace: v.string(),
      task: v.string(),
      user: v.string(),
      attachment: v.string(),
      expires_at: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
