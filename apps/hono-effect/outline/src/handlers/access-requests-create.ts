import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const accessRequestsCreateHandler = new Hono().post(
  '/accessRequests.create',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        documentId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the document to request access to.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
