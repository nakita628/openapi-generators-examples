import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getfullnameparsedmatchHandler = new Hono().get(
  '/getfullnameparsedmatch',
  sValidator(
    'query',
    z.object({ license: z.string(), firstname: z.string(), lastname: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
