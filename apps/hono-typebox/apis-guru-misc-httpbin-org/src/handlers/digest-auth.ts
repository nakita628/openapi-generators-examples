import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const digestAuthHandler = new Hono()
  .get(
    '/digest-auth/:qop/:user/:passwd',
    tbValidator(
      'param',
      Type.Object({ qop: Type.String(), user: Type.String(), passwd: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm',
    tbValidator(
      'param',
      Type.Object({
        qop: Type.String(),
        user: Type.String(),
        passwd: Type.String(),
        algorithm: Type.Optional(Type.String({ default: 'MD5' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm/:stale_after',
    tbValidator(
      'param',
      Type.Object({
        qop: Type.String(),
        user: Type.String(),
        passwd: Type.String(),
        algorithm: Type.Optional(Type.String({ default: 'MD5' })),
        stale_after: Type.Optional(Type.String({ default: 'never' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
