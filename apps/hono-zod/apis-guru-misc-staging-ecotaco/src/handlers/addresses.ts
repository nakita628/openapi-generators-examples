import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const addressesHandler = new Hono()
  .post(
    '/addresses/places_autocomplete',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses/places_details',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
