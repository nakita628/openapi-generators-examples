import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getweatherHandler = new Hono().get(
  '/getweather',
  sValidator('query', v.object({ license: v.string(), city: v.string(), state: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
