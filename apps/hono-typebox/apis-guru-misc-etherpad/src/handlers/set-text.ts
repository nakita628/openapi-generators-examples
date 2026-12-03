import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const setTextHandler = new Hono()
  .get(
    '/setText',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), text: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setText',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), text: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
