import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const commentsResolveHandler = new Hono().post(
  '/comments.resolve',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the comment.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
