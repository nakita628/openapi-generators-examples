import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const vehicleHistoryHandler = new Hono().get(
  '/vehicleHistory',
  sValidator('query', z.object({ jwt: z.string(), vin: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
