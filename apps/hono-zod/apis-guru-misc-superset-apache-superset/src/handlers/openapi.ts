import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const openapiHandler = new Hono().get(
  '/openapi/:version/_openapi',
  sValidator('param', z.object({ version: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
