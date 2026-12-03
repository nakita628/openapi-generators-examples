import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const openapiHandler = new Hono().get(
  '/openapi/:version/_openapi',
  sValidator('param', v.object({ version: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
