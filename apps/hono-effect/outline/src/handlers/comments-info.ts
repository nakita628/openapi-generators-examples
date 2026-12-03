import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const commentsInfoHandler = new Hono().post(
  '/comments.info',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        includeAnchorText: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Include the document text that the comment is anchored to, if any, in the response.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
