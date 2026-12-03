import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono().get(
  '/v1/nutrition',
  sValidator(
    'query',
    v.object({ query: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1500)) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
