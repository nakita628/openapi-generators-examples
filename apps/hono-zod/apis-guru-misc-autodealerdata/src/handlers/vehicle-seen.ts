import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const vehicleSeenHandler = new Hono().get(
  '/vehicleSeen',
  sValidator('query', z.object({ jwt: z.string(), vin: z.string(), afterDate: z.iso.date() })),
  (c) => { throw new Error('Not implemented') },
)
