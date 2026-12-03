import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getzipcodeinfoHandler = new Hono().get(
  '/getzipcodeinfo',
  sValidator('query', v.object({ license: v.string(), zip: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
