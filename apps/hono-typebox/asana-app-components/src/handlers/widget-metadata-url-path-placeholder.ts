import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const widgetMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/widget_metadata_url_path_placeholder',
  tbValidator(
    'query',
    Type.Object({
      resource_url: Type.String(),
      workspace: Type.String(),
      task: Type.String(),
      user: Type.String(),
      attachment: Type.String(),
      expires_at: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
