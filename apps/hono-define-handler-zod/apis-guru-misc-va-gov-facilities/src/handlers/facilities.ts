import { Hono } from 'hono'
import { getFacilitiesHandler, getFacilitiesAllHandler, getFacilitiesIdHandler } from '../routes'

export const facilitiesHandler = new Hono()
  .get(
    '/facilities',
    getFacilitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/facilities/all',
    getFacilitiesAllHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/facilities/:id',
    getFacilitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
