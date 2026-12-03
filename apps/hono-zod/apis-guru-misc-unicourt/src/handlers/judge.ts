import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const judgeHandler = new Hono().get(
  '/judge/:judgeId',
  sValidator(
    'param',
    z.object({
      judgeId: z
        .string()
        .length(18)
        .meta({ examples: ['JUDGgue04d2894de7a'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
