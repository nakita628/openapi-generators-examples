import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const vehicleHistoryHandler = new Hono().get(
  '/vehicleHistory',
  tbValidator('query', Type.Object({ jwt: Type.String(), vin: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
