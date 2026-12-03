import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const vehicleHistoryHandler = new Hono().get(
  '/vehicleHistory',
  sValidator('query', v.object({ jwt: v.string(), vin: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
