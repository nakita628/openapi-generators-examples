import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const imageHandler = new Hono().get(
  '/image/cache/car/:listingID/:imageID',
  tbValidator('param', Type.Object({ listingID: Type.String(), imageID: Type.String() })),
  tbValidator('query', Type.Object({ api_key: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
