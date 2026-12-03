import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsExportAllHandler = new Hono().post(
  '/collections.export_all',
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
      includeAttachments: Type.Optional(
        Type.Boolean({
          description: 'Whether to include attachments in the export.',
          default: true,
        }),
      ),
      includePrivate: Type.Optional(
        Type.Boolean({
          description: 'Whether to include private collections in the export.',
          default: true,
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
