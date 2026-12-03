import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const vehicleHandler = new Hono().get(
  '/Vehicle/:ids/Arrivals',
  tbValidator('param', Type.Object({ ids: Type.Array(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
