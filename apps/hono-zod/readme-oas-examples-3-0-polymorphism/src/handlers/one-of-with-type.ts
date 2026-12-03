import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oneOfWithTypeHandler = new Hono().post(
  '/one-of-with-type',
  sValidator(
    'json',
    z.object({
      event: z
        .xor([
          z.any().meta({ description: 'oneof one' }),
          z.any().meta({ description: 'oneof two' }),
        ])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
