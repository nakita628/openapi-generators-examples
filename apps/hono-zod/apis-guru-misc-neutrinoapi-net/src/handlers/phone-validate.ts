import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const phoneValidateHandler = new Hono().get(
  '/phone-validate',
  sValidator(
    'query',
    z.object({
      number: z.string(),
      'country-code': z.string().exactOptional(),
      ip: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
