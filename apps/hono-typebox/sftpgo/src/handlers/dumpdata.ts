import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DumpDataScopesSchema } from '../components'

export const dumpdataHandler = new Hono().get(
  '/dumpdata',
  tbValidator(
    'query',
    Type.Object({
      'output-file': Type.Optional(Type.String()),
      'output-data': Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
      indent: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
      scopes: Type.Optional(Type.Array(DumpDataScopesSchema)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
