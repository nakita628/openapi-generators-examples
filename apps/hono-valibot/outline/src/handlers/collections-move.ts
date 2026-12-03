import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const collectionsMoveHandler = new Hono().post(
  '/collections.move',
  sValidator(
    'json',
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the collection.'),
      ),
      index: v.pipe(
        v.string(),
        v.description(
          'The fractional index to move the collection to, used for ordering in the sidebar.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
