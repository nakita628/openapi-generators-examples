import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getcountrymatchHandler = new Hono().get(
  '/getcountrymatch',
  sValidator('query', v.object({ license: v.string(), country: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
