import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rootHandler = new Hono().get(
  '/',
  tbValidator(
    'query',
    Type.Object({
      hypermedia: Type.Optional(
        Type.Union([Type.Literal('yes'), Type.Literal('no')], { default: 'yes' }),
      ),
      'content-type': Type.Optional(
        Type.Union(
          [
            Type.Literal('application/json'),
            Type.Literal('text/html'),
            Type.Literal('text/xml'),
            Type.Literal('application/xml'),
          ],
          { default: 'application/json' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
