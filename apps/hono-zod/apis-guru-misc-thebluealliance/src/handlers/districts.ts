import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const districtsHandler = new Hono().get(
  '/districts/:year',
  sValidator(
    'param',
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
