import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authenticatorsHandler = new Hono().get(
  '/authenticators',
  sValidator(
    'header',
    z.object({
      'x-request-id': z
        .string()
        .regex(/^[a-zA-Z\d-]{1,255}$/)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
