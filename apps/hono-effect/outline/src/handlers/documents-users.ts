import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const documentsUsersHandler = new Hono().post(
  '/documents.users',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          jsonSchemaExamples: ['hDYep1TPAM'],
        }),
        query: Schema.optionalKey(
          Schema.String.annotate({ description: 'If set, will filter the results by user name.' }),
        ),
        userId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'If set, will filter the results to a specific user.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
