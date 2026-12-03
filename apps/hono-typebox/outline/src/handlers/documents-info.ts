import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsInfoHandler = new Hono().post(
  '/documents.info',
  tbValidator(
    'json',
    Type.Object({
      id: Type.Optional(
        Type.String({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      ),
      shareId: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'Unique identifier for a document share, a shareId may be used in place of a document UUID',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
