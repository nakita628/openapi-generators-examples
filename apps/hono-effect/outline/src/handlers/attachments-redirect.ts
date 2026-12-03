import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const attachmentsRedirectHandler = new Hono().post(
  '/attachments.redirect',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the attachment.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
