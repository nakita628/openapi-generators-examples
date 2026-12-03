import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const restMethodFlickrGalleriesGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.galleries.getPhotos',
  sValidator('query', type({ api_key: 'string', gallery_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
