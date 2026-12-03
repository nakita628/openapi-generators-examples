import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema } from '../components'

export const reactionsListHandler = new Hono().post(
  '/reactions.list',
  sValidator(
    'json',
    type(PaginationSchema).and(
      type({
        commentId: type('string.uuid').describe(
          'Identifier for the comment to list reactions for.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
