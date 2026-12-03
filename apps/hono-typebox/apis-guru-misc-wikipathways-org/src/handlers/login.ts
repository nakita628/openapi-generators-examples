import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const loginHandler = new Hono().get(
  '/login',
  tbValidator(
    'query',
    Type.Object({
      name: Type.String(),
      pass: Type.String(),
      format: Type.Optional(
        Type.Union(
          [
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('html'),
            Type.Literal('dump'),
            Type.Literal('jpg'),
            Type.Literal('pdf'),
          ],
          { default: 'xml' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
