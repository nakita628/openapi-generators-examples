import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getaddressmatchHandler = new Hono().get(
  '/getaddressmatch',
  sValidator('query', z.object({ license: z.string(), address: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
