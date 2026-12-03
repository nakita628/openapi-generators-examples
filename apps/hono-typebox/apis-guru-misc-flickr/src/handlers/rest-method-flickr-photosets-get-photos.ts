import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrPhotosetsGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.photosets.getPhotos',
  tbValidator(
    'query',
    Type.Object({ api_key: Type.String(), photoset_id: Type.String({ pattern: '^[0-9]+$' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
