import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commentsAddReactionHandler = new Hono().post(
  '/comments.add_reaction',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the comment.' }),
      emoji: Type.String({ description: 'A native emoji to react with, for example `😄`.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
