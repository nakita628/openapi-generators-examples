import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsUnpublishHandler = new Hono().post(
  '/documents.unpublish',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
      detach: Type.Optional(
        Type.Boolean({
          description: 'Whether to detach the document from the collection',
          default: false,
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
