import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const openapiTypeHandler = new Hono().get(
  '/openapi.:type',
  sValidator('param', v.object({ type: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
