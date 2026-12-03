import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const commentsRemoveReactionHandler = new Hono().post(
  '/comments.remove_reaction',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the comment.',
        }),
        emoji: Schema.String.annotate({
          description: 'The native emoji reaction to remove, for example `😄`.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
