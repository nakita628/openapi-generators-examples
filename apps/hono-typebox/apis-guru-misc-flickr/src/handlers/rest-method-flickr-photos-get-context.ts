import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrPhotosGetContextHandler = new Hono().get(
  '/rest?method=flickr.photos.getContext',
  tbValidator(
    'query',
    Type.Object({ api_key: Type.String(), photo_id: Type.String({ pattern: '^[0-9]+$' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
