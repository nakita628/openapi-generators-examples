import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrGalleriesGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.galleries.getPhotos',
  tbValidator('query', Type.Object({ api_key: Type.String(), gallery_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
