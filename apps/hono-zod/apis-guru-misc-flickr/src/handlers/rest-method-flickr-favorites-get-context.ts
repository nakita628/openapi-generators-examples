import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const restMethodFlickrFavoritesGetContextHandler = new Hono().get(
  '/rest?method=flickr.favorites.getContext',
  sValidator(
    'query',
    z.object({
      api_key: z.string(),
      photo_id: z.string().regex(/^[0-9]+$/),
      user_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
