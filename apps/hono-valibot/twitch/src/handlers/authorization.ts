import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authorizationHandler = new Hono().get(
  '/authorization/users',
  sValidator(
    'query',
    v.object({
      user_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
