import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
  sValidator(
    'param',
    v.object({
      'project-id': v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      'alert-key': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
