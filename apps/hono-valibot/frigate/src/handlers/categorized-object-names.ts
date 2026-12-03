import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categorizedObjectNamesHandler = new Hono().get(
  '/categorized_object_names',
  sValidator(
    'query',
    v.partial(
      v.object({
        object_type: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
