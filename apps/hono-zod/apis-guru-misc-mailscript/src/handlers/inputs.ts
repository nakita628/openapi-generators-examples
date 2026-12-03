import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inputsHandler = new Hono().get(
  '/inputs',
  sValidator('query', z.object({ name: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
