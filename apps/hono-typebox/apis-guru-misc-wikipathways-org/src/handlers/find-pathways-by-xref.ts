import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const findPathwaysByXrefHandler = new Hono().get(
  '/findPathwaysByXref',
  tbValidator(
    'query',
    Type.Object({
      ids: Type.Array(Type.Any()),
      codes: Type.Optional(Type.Array(Type.Any())),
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
