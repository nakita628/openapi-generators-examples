import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const idsHandler = new Hono().get(
  '/ids',
  tbValidator(
    'query',
    Type.Object({
      type: Type.Optional(
        Type.Union([
          Type.Literal('health'),
          Type.Literal('cemetery'),
          Type.Literal('benefits'),
          Type.Literal('vet_center'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
