import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const formMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/form_metadata_url_path_placeholder',
  tbValidator(
    'query',
    Type.Object({
      workspace: Type.String(),
      task: Type.String(),
      user: Type.String(),
      expires_at: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
