import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const basicHandler = new Hono().get(
  '/basic/:format',
  sValidator('param', z.object({ format: z.enum(['json', 'xml']) })),
  sValidator(
    'query',
    z.object({
      number: z.string().regex(/^[0-9-+\(\)\s]*$/),
      country: z
        .string()
        .regex(/[A-Z]{2}/)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
