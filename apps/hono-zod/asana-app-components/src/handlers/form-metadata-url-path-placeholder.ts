import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/form_metadata_url_path_placeholder',
  sValidator(
    'query',
    z.object({ workspace: z.string(), task: z.string(), user: z.string(), expires_at: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
