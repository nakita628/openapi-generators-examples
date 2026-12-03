import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const loginHandler = new Hono().post(
  '/login',
  sValidator(
    'json',
    z.object({
      email: z
        .string()
        .meta({ examples: ['aijaz@example.org'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ examples: ['hunter2'] })
        .exactOptional(),
      source: z.enum(['iOS', 'android', 'web']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
