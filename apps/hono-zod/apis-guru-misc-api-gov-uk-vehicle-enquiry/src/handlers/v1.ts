import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VehicleRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/vehicles',
  sValidator(
    'header',
    z.object({ 'x-api-key': z.string(), 'x-correlation-id': z.string().exactOptional() }),
  ),
  sValidator('json', VehicleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
