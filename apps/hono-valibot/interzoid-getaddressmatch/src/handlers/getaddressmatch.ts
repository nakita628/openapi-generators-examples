import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getaddressmatchHandler = new Hono().get(
  '/getaddressmatch',
  sValidator('query', v.object({ license: v.string(), address: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
