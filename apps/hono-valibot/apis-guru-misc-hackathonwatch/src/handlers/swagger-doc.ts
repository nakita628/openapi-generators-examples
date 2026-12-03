import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const swaggerDocHandler = new Hono().get(
  '/swagger_doc/:name.json',
  sValidator('param', v.object({ name: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
