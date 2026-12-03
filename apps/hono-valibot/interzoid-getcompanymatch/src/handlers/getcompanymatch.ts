import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getcompanymatchHandler = new Hono().get(
  '/getcompanymatch',
  sValidator('query', v.object({ license: v.string(), company: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
