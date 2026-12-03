import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const commentsUpdateHandler = new Hono().post(
  '/comments.update',
  sValidator(
    'json',
    type({
      id: 'string.uuid',
      'data?': type({}).describe('The body of the comment.'),
      'text?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('The body of the comment in markdown.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
