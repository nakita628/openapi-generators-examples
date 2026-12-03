import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const labelsHandler = new Hono().get(
  '/labels',
  sValidator('query', z.object({ camera: z.string().default('').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
