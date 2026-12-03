import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const commentsUpdateHandler = new Hono().post(
  '/comments.update',
  sValidator(
    'json',
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      data: v.optional(v.pipe(v.object({}), v.description('The body of the comment.'))),
      text: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10000)),
          v.description('The body of the comment in markdown.'),
          v.metadata({ examples: ['Sounds great'] }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
