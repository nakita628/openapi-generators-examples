import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const standardHandler = new Hono().get(
  '/standard',
  tbValidator(
    'query',
    Type.Object({
      fen: Type.String(),
      dtc: Type.Optional(
        Type.Union([Type.Literal('never'), Type.Literal('auxiliary'), Type.Literal('always')]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
