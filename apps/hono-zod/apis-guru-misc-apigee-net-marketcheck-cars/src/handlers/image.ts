import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const imageHandler = new Hono().get(
  '/image/cache/car/:listingID/:imageID',
  sValidator('param', z.object({ listingID: z.string(), imageID: z.string() })),
  sValidator('query', z.object({ api_key: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
