import { Hono } from 'hono'
import { getSeasonsHandler, getSeasonsIdHandler } from '../routes'

export const seasonsHandler = new Hono()
  .get(
    '/seasons',
    getSeasonsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/seasons/:id',
    getSeasonsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
