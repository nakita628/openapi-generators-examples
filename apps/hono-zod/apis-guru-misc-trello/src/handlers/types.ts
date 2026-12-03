import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const typesHandler = new Hono().get(
  '/types/:id',
  sValidator('param', z.object({ id: z.string() })),
  sValidator('query', z.object({ key: z.string(), token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
