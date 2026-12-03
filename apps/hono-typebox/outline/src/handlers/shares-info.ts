import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sharesInfoHandler = new Hono().post(
  '/shares.info',
  tbValidator(
    'json',
    Type.Object({
      id: Type.Optional(
        Type.String({
          description:
            'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
        }),
      ),
      documentId: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'Unique identifier for a document. One of id or documentId must be provided.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
