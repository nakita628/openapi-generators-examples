import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tokenHandler = new Hono().get(
  '/token',
  sValidator('header', type({ 'x-sftpgo-otp?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
