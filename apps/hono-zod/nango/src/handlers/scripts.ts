import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scriptsHandler = new Hono().get(
  '/scripts/config',
  sValidator('query', z.object({ format: z.enum(['nango', 'openai']).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
