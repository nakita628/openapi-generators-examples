import { Hono } from 'hono'
import { getDevelopersHandler, getDevelopersIdHandler } from '../routes'

export const developersHandler = new Hono()
  .get(
    '/developers',
    getDevelopersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/developers/:id',
    getDevelopersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
