import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commentsRemoveReactionHandler = new Hono().post(
  '/comments.remove_reaction',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the comment.' }),
      emoji: Type.String({ description: 'The native emoji reaction to remove, for example `😄`.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
