import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const revisionsUpdateHandler = new Hono().post(
  '/revisions.update',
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
        v.description('Unique identifier for the revision.'),
      ),
      name: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('The name of the revision, or `null` to remove an existing name.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
