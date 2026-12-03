import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getcitymatchHandler = new Hono().get(
  '/getcitymatch',
  sValidator('query', v.object({ license: v.string(), city: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
