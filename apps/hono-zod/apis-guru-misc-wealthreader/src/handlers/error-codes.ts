import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const errorCodesHandler = new Hono().get(
  '/error-codes',
  sValidator('query', z.object({ lang: z.enum(['es', 'en']).default('es').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
