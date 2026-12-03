import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const checkCodeHandler = new Hono().post(
  '/checkCode',
  sValidator(
    'json',
    z.object({
      code: z.string().default('123456').exactOptional(),
      email: z.string().default('test@test.com').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
