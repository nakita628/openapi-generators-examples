import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const revisionsUpdateHandler = new Hono().post(
  '/revisions.update',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the revision.'),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('The name of the revision, or `null` to remove an existing name.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
