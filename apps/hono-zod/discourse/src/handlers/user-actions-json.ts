import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  sValidator(
    'query',
    z.object({
      offset: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      username: z.string(),
      filter: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
