import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const documentsRemoveGroupHandler = new Hono().post(
  '/documents.remove_group',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        groupId: Schema.String.check(Schema.isUUID()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
