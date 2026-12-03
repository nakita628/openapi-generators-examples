import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const revisionsInfoHandler = new Hono().post(
  '/revisions.info',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the revision.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
