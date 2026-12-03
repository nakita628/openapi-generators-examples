import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const imageHandler = new Hono().get(
  '/image/cache/car/:listingID/:imageID',
  sValidator('param', type({ listingID: 'string', imageID: 'string' })),
  sValidator('query', type({ 'api_key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
