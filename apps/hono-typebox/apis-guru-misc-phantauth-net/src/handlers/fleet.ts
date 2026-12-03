import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const fleetHandler = new Hono().get(
  '/fleet/:fleetname',
  tbValidator('param', Type.Object({ fleetname: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
