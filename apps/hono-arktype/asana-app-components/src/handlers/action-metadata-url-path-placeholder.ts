import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/action.metadata_url_path_placeholder',
  sValidator(
    'query',
    type({
      'action?': 'string',
      action_type: 'string',
      project: 'string',
      workspace: 'string',
      user: 'string',
      expires_at: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
