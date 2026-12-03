import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrPhotosGetExifHandler = new Hono().get(
  '/rest?method=flickr.photos.getExif',
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.String(),
      photo_id: Type.String({ pattern: '^[0-9]+$' }),
      secret: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
