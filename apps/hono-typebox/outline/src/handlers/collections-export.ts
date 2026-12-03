import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsExportHandler = new Hono().post(
  '/collections.export',
  tbValidator(
    'json',
    Type.Object({
      format: Type.Optional(
        Type.Union([
          Type.Literal('outline-markdown'),
          Type.Literal('json'),
          Type.Literal('html'),
          Type.Literal('okf'),
        ]),
      ),
      id: Type.String({ format: 'uuid' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
