import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scoreboardHandler = new Hono().get(
  '/scoreboard',
  sValidator(
    'query',
    z.object({
      classification: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
