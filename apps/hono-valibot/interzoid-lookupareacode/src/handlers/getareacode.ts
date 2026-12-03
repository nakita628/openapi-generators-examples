import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getareacodeHandler = new Hono().get(
  '/getareacode',
  sValidator('query', v.object({ license: v.string(), areacode: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
