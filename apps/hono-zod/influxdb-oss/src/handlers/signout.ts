import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const signoutHandler = new Hono().post(
  '/signout',
  sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
