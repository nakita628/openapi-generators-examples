import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrPhotosGetSizesHandler = new Hono().get(
  '/rest?method=flickr.photos.getSizes',
  tbValidator(
    'query',
    Type.Object({ api_key: Type.String(), photo_id: Type.String({ pattern: '^[0-9]+$' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
