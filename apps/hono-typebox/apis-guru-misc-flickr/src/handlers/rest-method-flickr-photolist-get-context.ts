import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrPhotolistGetContextHandler = new Hono().get(
  '/rest?method=flickr.photolist.getContext',
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.String(),
      photo_id: Type.String({ pattern: '^[0-9]+$' }),
      photolist_id: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
