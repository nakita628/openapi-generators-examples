import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const restMethodFlickrGalleriesGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.galleries.getPhotos',
  sValidator('query', v.object({ api_key: v.string(), gallery_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
