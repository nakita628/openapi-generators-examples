import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const commentsRemoveReactionHandler = new Hono().post(
  '/comments.remove_reaction',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the comment.'),
      emoji: type('string').describe('The native emoji reaction to remove, for example `😄`.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
