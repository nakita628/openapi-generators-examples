import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const restMethodFlickrPhotosetsGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.photosets.getPhotos',
  sValidator('query', z.object({ api_key: z.string(), photoset_id: z.string().regex(/^[0-9]+$/) })),
  (c) => { throw new Error('Not implemented') },
)
