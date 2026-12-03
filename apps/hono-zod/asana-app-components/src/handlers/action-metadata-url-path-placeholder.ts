import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/action.metadata_url_path_placeholder',
  sValidator(
    'query',
    z.object({
      action: z.string().exactOptional(),
      action_type: z.string(),
      project: z.string(),
      workspace: z.string(),
      user: z.string(),
      expires_at: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
