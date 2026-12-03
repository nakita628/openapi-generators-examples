import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const openapiTypeHandler = new Hono().get(
  '/openapi.:type',
  sValidator('param', z.object({ type: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
