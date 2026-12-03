import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const imageHandler = new Hono().get(
  '/image/cache/car/:listingID/:imageID',
  sValidator('param', v.object({ listingID: v.string(), imageID: v.string() })),
  sValidator('query', v.partial(v.object({ api_key: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
