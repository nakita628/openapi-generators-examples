import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const commentsAddReactionHandler = new Hono().post(
  '/comments.add_reaction',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the comment.',
        }),
        emoji: Schema.String.annotate({
          description: 'A native emoji to react with, for example `😄`.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
