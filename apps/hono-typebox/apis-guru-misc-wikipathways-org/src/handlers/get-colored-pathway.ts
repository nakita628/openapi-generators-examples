import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getColoredPathwayHandler = new Hono().get(
  '/getColoredPathway',
  tbValidator(
    'query',
    Type.Object({
      pwId: Type.String(),
      revision: Type.String(),
      graphId: Type.Array(Type.Any()),
      color: Type.Array(Type.Any()),
      fileType: Type.String(),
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
