import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const restMethodFlickrPhotosGetContextHandler = new Hono().get(
  '/rest?method=flickr.photos.getContext',
  sValidator('query', z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) })),
  (c) => { throw new Error('Not implemented') },
)
