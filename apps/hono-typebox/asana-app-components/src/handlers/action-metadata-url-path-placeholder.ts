import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/action.metadata_url_path_placeholder',
  tbValidator(
    'query',
    Type.Object({
      action: Type.Optional(Type.String()),
      action_type: Type.String(),
      project: Type.String(),
      workspace: Type.String(),
      user: Type.String(),
      expires_at: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
