import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const removeOntologyTagHandler = new Hono().get(
  '/removeOntologyTag',
  tbValidator(
    'query',
    Type.Object({
      pwId: Type.String(),
      termId: Type.String(),
      auth: Type.String(),
      user: Type.String(),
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
