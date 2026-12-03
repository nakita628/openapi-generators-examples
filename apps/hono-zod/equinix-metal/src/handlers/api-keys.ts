import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiKeysHandler = new Hono().delete(
  '/api-keys/:id',
  sValidator('param', z.object({ id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
