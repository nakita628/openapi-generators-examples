import { Hono } from 'hono'
import { getFiltersCreateHandler, getFiltersFiltersHandler } from '../routes'

export const filtersHandler = new Hono()
  .get(
    '/filters/create',
    getFiltersCreateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/filters/:filters',
    getFiltersFiltersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
