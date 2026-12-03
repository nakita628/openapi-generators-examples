import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authorizationHandler = new Hono().get(
  '/authorization/users',
  sValidator(
    'query',
    z.object({
      user_id: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
