import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const branchesHandler = new Hono()
  .get(
    '/branches',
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
    '/branches',
    tbValidator(
      'header',
      Type.Object({
        'if-modified-since': Type.Optional(Type.String()),
        'if-none-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
