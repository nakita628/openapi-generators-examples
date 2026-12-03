import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const registerHandler = new Hono().post(
  '/register',
  sValidator(
    'query',
    z.object({
      email: z.email(),
      password: z.string(),
      cgu: z.stringbool(),
      firstname: z.string().exactOptional(),
      lastname: z.string().exactOptional(),
      metadata: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            )
            .nullable(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
