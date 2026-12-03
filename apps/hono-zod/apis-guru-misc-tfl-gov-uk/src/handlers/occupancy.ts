import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const occupancyHandler = new Hono()
  .get(
    '/Occupancy/BikePoints/:ids',
    sValidator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Occupancy/CarPark', (c) => { throw new Error('Not implemented') })
  .get('/Occupancy/CarPark/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/Occupancy/ChargeConnector', (c) => { throw new Error('Not implemented') })
  .get(
    '/Occupancy/ChargeConnector/:ids',
    sValidator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
