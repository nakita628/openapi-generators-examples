import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const addressesHandler = new Hono()
  .post(
    '/addresses/places_autocomplete',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String()),
        'accept-language': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses/places_details',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String()),
        'accept-language': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
