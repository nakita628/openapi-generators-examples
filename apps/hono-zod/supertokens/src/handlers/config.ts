import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const configHandler = new Hono().get(
  '/config',
  sValidator(
    'query',
    z.object({
      pid: z
        .string()
        .meta({ examples: [21307] })
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      authorization: z.string().exactOptional(),
      'cdi-version': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
