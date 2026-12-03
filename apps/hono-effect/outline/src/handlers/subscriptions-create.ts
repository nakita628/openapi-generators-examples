import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const subscriptionsCreateHandler = new Hono().post(
  '/subscriptions.create',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        event: Schema.Literal('documents').annotate({
          description: 'The type of event to subscribe to.',
        }),
        documentId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
