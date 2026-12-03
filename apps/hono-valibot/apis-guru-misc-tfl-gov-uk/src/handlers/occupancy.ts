import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const occupancyHandler = new Hono()
  .get(
    '/Occupancy/BikePoints/:ids',
    sValidator(
      'param',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Occupancy/CarPark', (c) => { throw new Error('Not implemented') })
  .get('/Occupancy/CarPark/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/Occupancy/ChargeConnector', (c) => { throw new Error('Not implemented') })
  .get(
    '/Occupancy/ChargeConnector/:ids',
    sValidator(
      'param',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
