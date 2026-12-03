import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const subscriptionsInfoHandler = new Hono().post(
  '/subscriptions.info',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        event: Schema.Literal('documents').annotate({
          description: 'The type of event that is subscribed to.',
        }),
        documentId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'The subscribed collection. Provide exactly one of documentId or collectionId.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
