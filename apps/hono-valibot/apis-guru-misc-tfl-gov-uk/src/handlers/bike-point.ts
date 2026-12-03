import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bikePointHandler = new Hono()
  .get('/BikePoint', (c) => { throw new Error('Not implemented') })
  .get('/BikePoint/Search', sValidator('query', v.object({ query: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/BikePoint/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
