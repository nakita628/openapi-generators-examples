import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { VehicleRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/vehicles',
  tbValidator(
    'header',
    Type.Object({ 'x-api-key': Type.String(), 'x-correlation-id': Type.Optional(Type.String()) }),
  ),
  tbValidator('json', VehicleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
