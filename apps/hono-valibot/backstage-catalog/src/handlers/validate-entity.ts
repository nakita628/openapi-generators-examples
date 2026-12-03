import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const validateEntityHandler = new Hono().post(
  '/validate-entity',
  sValidator('json', v.object({ location: v.string(), entity: v.record(v.string(), v.any()) })),
  (c) => { throw new Error('Not implemented') },
)
