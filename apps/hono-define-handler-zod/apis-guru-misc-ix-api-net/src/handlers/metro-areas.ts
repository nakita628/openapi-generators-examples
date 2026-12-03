import { Hono } from 'hono'
import { getMetroAreasHandler, getMetroAreasIdHandler } from '../routes'

export const metroAreasHandler = new Hono()
  .get(
    '/metro-areas',
    getMetroAreasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metro-areas/:id',
    getMetroAreasIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
