import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/action.metadata_url_path_placeholder',
  sValidator(
    'query',
    v.object({
      action: v.optional(v.string()),
      action_type: v.string(),
      project: v.string(),
      workspace: v.string(),
      user: v.string(),
      expires_at: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
