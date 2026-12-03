import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const bikePointHandler = new Hono()
  .get('/BikePoint', (c) => { throw new Error('Not implemented') })
  .get('/BikePoint/Search', tbValidator('query', Type.Object({ query: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/BikePoint/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
