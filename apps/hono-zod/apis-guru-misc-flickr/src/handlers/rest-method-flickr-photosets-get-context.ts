import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const restMethodFlickrPhotosetsGetContextHandler = new Hono().get(
  '/rest?method=flickr.photosets.getContext',
  sValidator(
    'query',
    z.object({
      api_key: z.string(),
      photo_id: z.string().regex(/^[0-9]+$/),
      photoset_id: z
        .string()
        .regex(/^[0-9]+$/)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
