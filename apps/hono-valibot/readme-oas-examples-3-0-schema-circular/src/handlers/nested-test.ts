import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const nestedTestHandler = new Hono().put(
  '/nestedTest',
  sValidator(
    'json',
    v.partial(
      v.object({
        foo: v.string(),
        arr: v.array(
          v.array(v.array(v.array(v.array(v.array(v.array(v.array(v.array(v.string())))))))),
        ),
        obj: v.partial(
          v.object({
            ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
              v.partial(
                v.object({
                  fooa: v.partial(v.object({ 'foob:': v.partial(v.object({ fooc: v.string() })) })),
                }),
              ),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
