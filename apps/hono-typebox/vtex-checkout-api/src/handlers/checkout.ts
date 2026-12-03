import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const checkoutHandler = new Hono().get(
  '/checkout/changeToAnonymousUser/:orderFormId',
  tbValidator(
    'param',
    Type.Object({
      orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      accept: Type.Optional(Type.String({ default: 'application/json' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
