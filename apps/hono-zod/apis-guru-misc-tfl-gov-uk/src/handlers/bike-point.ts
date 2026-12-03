import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bikePointHandler = new Hono()
  .get('/BikePoint', (c) => { throw new Error('Not implemented') })
  .get('/BikePoint/Search', sValidator('query', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/BikePoint/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
