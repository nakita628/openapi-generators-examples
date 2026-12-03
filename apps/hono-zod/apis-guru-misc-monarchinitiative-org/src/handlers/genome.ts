import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  sValidator(
    'param',
    z.object({ build: z.string(), reference: z.string(), begin: z.string(), end: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
