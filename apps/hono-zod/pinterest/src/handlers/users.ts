import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono().get(
  '/users/:username/interests/follow',
  sValidator('param', z.object({ username: z.string().regex(/(?!^\d+$)^.+$/) })),
  sValidator(
    'query',
    z.object({
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
