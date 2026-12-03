import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { VehicleRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/vehicles',
  sValidator('header', type({ 'x-api-key': 'string', 'x-correlation-id?': 'string' })),
  sValidator('json', VehicleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
