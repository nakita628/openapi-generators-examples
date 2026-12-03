import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authorizeTokenHandler = new Hono().post(
  '/authorizeToken',
  sValidator(
    'json',
    v.object({ login: v.string(), token: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) }),
  ),
  sValidator(
    'form',
    v.object({ login: v.string(), token: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
