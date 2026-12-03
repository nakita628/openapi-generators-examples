import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getareacodeHandler = new Hono().get(
  '/getareacode',
  sValidator('query', z.object({ license: z.string(), areacode: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
