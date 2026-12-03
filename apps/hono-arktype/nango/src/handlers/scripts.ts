import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scriptsHandler = new Hono().get(
  '/scripts/config',
  sValidator('query', type({ 'format?': "'nango' | 'openai'" })),
  (c) => { throw new Error('Not implemented') },
)
