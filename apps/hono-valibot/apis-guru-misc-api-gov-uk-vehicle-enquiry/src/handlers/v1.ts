import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VehicleRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/vehicles',
  sValidator(
    'header',
    v.object({ 'x-api-key': v.string(), 'x-correlation-id': v.optional(v.string()) }),
  ),
  sValidator('json', VehicleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
