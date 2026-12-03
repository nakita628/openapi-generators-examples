import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const setHtmlHandler = new Hono()
  .get(
    '/setHTML',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), html: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setHTML',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), html: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
