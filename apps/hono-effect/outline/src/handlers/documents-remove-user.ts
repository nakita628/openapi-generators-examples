import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const documentsRemoveUserHandler = new Hono().post(
  '/documents.remove_user',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        userId: Schema.String.check(Schema.isUUID()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
