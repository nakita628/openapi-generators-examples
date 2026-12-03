import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const widgetMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/widget_metadata_url_path_placeholder',
  sValidator(
    'query',
    type({
      resource_url: 'string',
      workspace: 'string',
      task: 'string',
      user: 'string',
      attachment: 'string',
      expires_at: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
