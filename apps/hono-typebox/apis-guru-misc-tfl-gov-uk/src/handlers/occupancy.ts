import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const occupancyHandler = new Hono()
  .get(
    '/Occupancy/BikePoints/:ids',
    tbValidator('param', Type.Object({ ids: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Occupancy/CarPark', (c) => { throw new Error('Not implemented') })
  .get(
    '/Occupancy/CarPark/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Occupancy/ChargeConnector', (c) => { throw new Error('Not implemented') })
  .get(
    '/Occupancy/ChargeConnector/:ids',
    tbValidator('param', Type.Object({ ids: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
