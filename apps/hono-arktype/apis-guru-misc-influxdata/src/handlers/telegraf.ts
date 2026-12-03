import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const telegrafHandler = new Hono().get(
  '/telegraf/plugins',
  sValidator('query', type({ 'type?': 'string' })),
  sValidator('header', type({ 'zap-trace-span?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
