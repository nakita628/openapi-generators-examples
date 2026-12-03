import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getTextHandler = new Hono()
  .get(
    '/getText',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), rev: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getText',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), rev: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
