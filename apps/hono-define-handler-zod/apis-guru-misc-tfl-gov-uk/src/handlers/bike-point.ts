import { Hono } from 'hono'
import { getBikePointHandler, getBikePointSearchHandler, getBikePointIdHandler } from '../routes'

export const bikePointHandler = new Hono()
  .get(
    '/BikePoint',
    getBikePointHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BikePoint/Search',
    getBikePointSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BikePoint/:id',
    getBikePointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
