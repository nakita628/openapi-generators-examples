import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/form_metadata_url_path_placeholder',
  sValidator(
    'query',
    type({ workspace: 'string', task: 'string', user: 'string', expires_at: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
