import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const subscriptionsCreateHandler = new Hono().post(
  '/subscriptions.create',
  tbValidator(
    'json',
    Type.Object({
      event: Type.Literal('documents', { description: 'The type of event to subscribe to.' }),
      documentId: Type.Optional(
        Type.String({
          description:
            'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        }),
      ),
      collectionId: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
