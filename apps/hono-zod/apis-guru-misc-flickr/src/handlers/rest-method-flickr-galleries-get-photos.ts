import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const restMethodFlickrGalleriesGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.galleries.getPhotos',
  sValidator('query', z.object({ api_key: z.string(), gallery_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
