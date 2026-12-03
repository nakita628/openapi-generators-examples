import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const telegrafHandler = new Hono().get(
  '/telegraf/plugins',
  sValidator('query', z.object({ type: z.string().exactOptional() })),
  sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
