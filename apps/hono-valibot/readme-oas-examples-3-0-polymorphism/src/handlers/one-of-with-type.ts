import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oneOfWithTypeHandler = new Hono().post(
  '/one-of-with-type',
  sValidator(
    'json',
    v.partial(
      v.object({
        event: v.union([
          v.pipe(v.any(), v.description('oneof one')),
          v.pipe(v.any(), v.description('oneof two')),
        ]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
