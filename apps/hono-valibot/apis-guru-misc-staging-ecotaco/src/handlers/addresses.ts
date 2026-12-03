import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const addressesHandler = new Hono()
  .post(
    '/addresses/places_autocomplete',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses/places_details',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
