import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bikePointHandler = new Hono()
  .get('/BikePoint', (c) => { throw new Error('Not implemented') })
  .get('/BikePoint/Search', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/BikePoint/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
