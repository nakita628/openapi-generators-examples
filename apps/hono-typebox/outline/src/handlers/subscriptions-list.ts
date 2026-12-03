import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema } from '../components'

export const subscriptionsListHandler = new Hono().post(
  '/subscriptions.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      Type.Object({
        event: Type.Literal('documents', {
          description: 'The type of event that is subscribed to.',
        }),
        documentId: Type.Optional(
          Type.String({
            description:
              'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          }),
        ),
        collectionId: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
          }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
