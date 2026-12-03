import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const promotionalCodesHandler = new Hono()
  .get(
    '/promotional_codes',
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
    '/promotional_codes',
    tbValidator('header', Type.Object({ accept: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
