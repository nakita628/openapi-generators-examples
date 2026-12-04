import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tokenHandler = new Hono().get(
  '/token',
  sValidator('header', v.partial(v.object({ 'x-sftpgo-otp': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
