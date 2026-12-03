import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getcitystandardHandler = new Hono().get(
  '/getcitystandard',
  sValidator('query', v.object({ license: v.string(), city: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
