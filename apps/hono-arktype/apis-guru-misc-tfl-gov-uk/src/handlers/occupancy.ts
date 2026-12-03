import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const occupancyHandler = new Hono()
  .get(
    '/Occupancy/BikePoints/:ids',
    sValidator(
      'param',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Occupancy/CarPark', (c) => { throw new Error('Not implemented') })
  .get('/Occupancy/CarPark/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/Occupancy/ChargeConnector', (c) => { throw new Error('Not implemented') })
  .get(
    '/Occupancy/ChargeConnector/:ids',
    sValidator(
      'param',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
