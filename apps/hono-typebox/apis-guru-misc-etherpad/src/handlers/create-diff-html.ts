import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const createDiffHtmlHandler = new Hono()
  .get(
    '/createDiffHTML',
    tbValidator(
      'query',
      Type.Object({
        padID: Type.Optional(Type.String()),
        startRev: Type.Optional(Type.String()),
        endRev: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createDiffHTML',
    tbValidator(
      'query',
      Type.Object({
        padID: Type.Optional(Type.String()),
        startRev: Type.Optional(Type.String()),
        endRev: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
