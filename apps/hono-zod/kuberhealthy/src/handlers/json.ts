import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const jsonHandler = new Hono().get(
  '/json',
  sValidator('query', z.object({ namespace: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
