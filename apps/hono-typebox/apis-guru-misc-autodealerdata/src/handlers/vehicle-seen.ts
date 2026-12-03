import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const vehicleSeenHandler = new Hono().get(
  '/vehicleSeen',
  tbValidator(
    'query',
    Type.Object({
      jwt: Type.String(),
      vin: Type.String(),
      afterDate: Type.String({ format: 'date' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
