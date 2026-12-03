import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const restMethodFlickrPhotosGetSizesHandler = new Hono().get(
  '/rest?method=flickr.photos.getSizes',
  sValidator('query', z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) })),
  (c) => { throw new Error('Not implemented') },
)
