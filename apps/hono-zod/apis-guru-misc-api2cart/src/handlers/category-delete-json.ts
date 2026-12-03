import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoryDeleteJsonHandler = new Hono().delete(
  '/category.delete.json',
  sValidator('query', z.object({ id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
