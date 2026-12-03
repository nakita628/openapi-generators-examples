import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const addressesHandler = new Hono()
  .post(
    '/addresses/places_autocomplete',
    sValidator('header', type({ 'accept?': 'string', 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses/places_details',
    sValidator('header', type({ 'accept?': 'string', 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
