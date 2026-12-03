import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commercialCreditCardsHandler = new Hono()
  .get(
    '/commercial-credit-cards',
    tbValidator(
      'header',
      Type.Object({
        'if-modified-since': Type.Optional(Type.String()),
        'if-none-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/commercial-credit-cards',
    tbValidator(
      'header',
      Type.Object({
        'if-modified-since': Type.Optional(Type.String()),
        'if-none-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
