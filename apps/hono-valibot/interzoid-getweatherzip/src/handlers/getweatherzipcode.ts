import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getweatherzipcodeHandler = new Hono().get(
  '/getweatherzipcode',
  sValidator('query', v.object({ license: v.string(), zip: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
