import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const checkCodeHandler = new Hono().post(
  '/checkCode',
  sValidator(
    'json',
    v.object({
      code: v.optional(v.string(), '123456'),
      email: v.optional(v.string(), 'test@test.com'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
