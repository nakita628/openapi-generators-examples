import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrPhotosetsGetContextHandler = new Hono().get(
  '/rest?method=flickr.photosets.getContext',
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.String(),
      photo_id: Type.String({ pattern: '^[0-9]+$' }),
      photoset_id: Type.Optional(Type.String({ pattern: '^[0-9]+$' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
