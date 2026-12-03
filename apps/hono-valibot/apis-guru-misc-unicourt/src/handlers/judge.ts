import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const judgeHandler = new Hono().get(
  '/judge/:judgeId',
  sValidator(
    'param',
    v.object({
      judgeId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['JUDGgue04d2894de7a'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
