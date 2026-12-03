import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const appendTextHandler = new Hono()
  .get(
    '/appendText',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), text: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appendText',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), text: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
