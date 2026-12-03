import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cookiesFormNonExplodedHandler = new Hono().get(
  '/cookies#formNonExploded',
  sValidator(
    'cookie',
    v.partial(
      v.object({
        primitive: v.string(),
        array: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        object: v.partial(v.object({ name: v.string(), description: v.string() })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
