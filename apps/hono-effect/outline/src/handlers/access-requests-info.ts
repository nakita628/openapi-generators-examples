import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const accessRequestsInfoHandler = new Hono().post(
  '/accessRequests.info',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the access request.',
          }),
        ),
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Identifier for the document to find a pending request for the current user.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
