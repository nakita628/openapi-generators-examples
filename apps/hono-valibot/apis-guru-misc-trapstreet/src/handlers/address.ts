import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const addressHandler = new Hono().get(
  '/:address',
  sValidator('param', v.object({ address: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
