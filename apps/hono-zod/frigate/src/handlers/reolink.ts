import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reolinkHandler = new Hono().get(
  '/reolink/detect',
  sValidator(
    'query',
    z.object({
      host: z.string().default('').exactOptional(),
      username: z.string().default('').exactOptional(),
      password: z.string().default('').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
