import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String()),
        'accept-language': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts',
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
    '/accounts',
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
    '/accounts/password',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String()),
        'accept-language': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/payment_methods',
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
    '/accounts/settings',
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
    '/accounts/sign_in',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String()),
        'accept-language': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/update_password',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String()),
        'accept-language': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
