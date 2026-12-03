import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getareacodefromnumberHandler = new Hono().get(
  '/getareacodefromnumber',
  sValidator('query', v.object({ license: v.string(), number: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
