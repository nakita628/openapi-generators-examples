import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statusHandler = new Hono().get(
  '/status',
  sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
