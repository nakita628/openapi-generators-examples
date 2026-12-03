import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restoreRevisionHandler = new Hono()
  .get(
    '/restoreRevision',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), rev: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restoreRevision',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), rev: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
