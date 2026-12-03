import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const widgetMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/widget_metadata_url_path_placeholder',
  sValidator(
    'query',
    z.object({
      resource_url: z.string(),
      workspace: z.string(),
      task: z.string(),
      user: z.string(),
      attachment: z.string(),
      expires_at: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
