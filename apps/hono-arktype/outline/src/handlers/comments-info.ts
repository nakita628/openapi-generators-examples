import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const commentsInfoHandler = new Hono().post(
  '/comments.info',
  sValidator(
    'json',
    type({
      id: 'string.uuid',
      'includeAnchorText?': type('boolean').describe(
        'Include the document text that the comment is anchored to, if any, in the response.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
