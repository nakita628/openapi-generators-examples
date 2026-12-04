import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tokenHandler = new Hono().get(
  '/token',
  sValidator('header', z.object({ 'x-sftpgo-otp': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
