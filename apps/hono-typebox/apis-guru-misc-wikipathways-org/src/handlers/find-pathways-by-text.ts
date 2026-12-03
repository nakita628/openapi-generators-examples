import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const findPathwaysByTextHandler = new Hono().get(
  '/findPathwaysByText',
  tbValidator(
    'query',
    Type.Object({
      query: Type.String(),
      species: Type.Optional(Type.String()),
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
