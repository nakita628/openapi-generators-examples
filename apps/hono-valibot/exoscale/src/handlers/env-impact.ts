import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const envImpactHandler = new Hono().get(
  '/env-impact/:period',
  sValidator('param', v.object({ period: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
