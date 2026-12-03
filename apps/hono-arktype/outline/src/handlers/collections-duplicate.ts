import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsDuplicateHandler = new Hono().post(
  '/collections.duplicate',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the collection to duplicate.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          "An optional name for the new collection. If omitted, the original collection's name is reused.",
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
