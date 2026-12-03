import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const vehicleHistoryHandler = new Hono().get(
  '/vehicleHistory',
  sValidator('query', type({ jwt: 'string', vin: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
