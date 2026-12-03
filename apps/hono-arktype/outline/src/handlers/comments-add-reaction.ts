import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const commentsAddReactionHandler = new Hono().post(
  '/comments.add_reaction',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the comment.'),
      emoji: type('string').describe('A native emoji to react with, for example `😄`.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
