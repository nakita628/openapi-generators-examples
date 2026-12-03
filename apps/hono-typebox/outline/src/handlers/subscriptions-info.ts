import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const subscriptionsInfoHandler = new Hono().post(
  '/subscriptions.info',
  tbValidator(
    'json',
    Type.Object({
      event: Type.Literal('documents', { description: 'The type of event that is subscribed to.' }),
      documentId: Type.Optional(
        Type.String({
          description:
            'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        }),
      ),
      collectionId: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'The subscribed collection. Provide exactly one of documentId or collectionId.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
